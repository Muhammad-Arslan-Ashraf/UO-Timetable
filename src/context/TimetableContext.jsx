import { createContext, useContext, useState, useEffect } from 'react';
import { db } from '../firebase/firebase';
import { collection, onSnapshot, doc, setDoc, deleteDoc, serverTimestamp, query, orderBy, limit, collectionGroup } from 'firebase/firestore';
import { DEPARTMENTS } from '../data/sampleData';

const TimetableContext = createContext(null);

export const TimetableProvider = ({ children }) => {
  const [timetables, setTimetables] = useState([]);
  const [totalTimetablesCount, setTotalTimetablesCount] = useState(0);
  const [notifications, setNotifications] = useState([]);

  // Helper to derive department ID from department name
  const getDeptId = (departmentName) => {
    if (!departmentName) return 'general';
    return departmentName.toLowerCase().replace(/[^a-z0-9]/g, '-');
  };

  // State to scope database query, defaulting to the first department
  const [selectedDeptId, setSelectedDeptId] = useState(() => {
    return DEPARTMENTS[0] ? getDeptId(DEPARTMENTS[0]) : 'general';
  });

  // Listen to Firestore for global total count of all timetables across all departments
  useEffect(() => {
    try {
      const q = query(collectionGroup(db, 'timetables'));
      const unsubscribe = onSnapshot(q, (snapshot) => {
        setTotalTimetablesCount(snapshot.docs.length);
      }, (error) => {
        console.warn("Error fetching total timetables count:", error);
      });
      return () => unsubscribe();
    } catch (err) {
      console.warn("CollectionGroup error:", err);
    }
  }, []);

  // Listen to Firestore for timetables under the selected department only
  useEffect(() => {
    if (!selectedDeptId) {
      setTimetables([]);
      return;
    }

    const q = query(collection(db, 'departments', selectedDeptId, 'timetables'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedTimetables = snapshot.docs.map(doc => ({
        ...doc.data(),
        id: doc.id,
        _deptId: selectedDeptId
      }));
      setTimetables(fetchedTimetables);
    }, (error) => {
      console.error("Error fetching timetables from Firestore:", error);
    });

    return () => unsubscribe();
  }, [selectedDeptId]);

  // Listen to Firestore for notifications with a limit of 30
  useEffect(() => {
    const q = query(
      collection(db, 'notifications'),
      orderBy('createdAt', 'desc'),
      limit(30)
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedNotifications = snapshot.docs.map(doc => ({
        ...doc.data(),
        id: doc.id
      }));
      const sortedNotifs = fetchedNotifications.sort((a, b) => new Date(b.createdAt || b.date) - new Date(a.createdAt || a.date));
      setNotifications(sortedNotifs);
    }, (error) => {
      console.error("Error fetching notifications from Firestore:", error);
    });

    return () => unsubscribe();
  }, []);

  const addTimetable = async (timetable) => {
    try {
      const deptId = getDeptId(timetable.department);
      
      // Ensure department document exists
      await setDoc(doc(db, 'departments', deptId), {
        name: timetable.department || 'General',
        updatedAt: serverTimestamp()
      }, { merge: true });

      // Add timetable to subcollection
      await setDoc(doc(db, 'departments', deptId, 'timetables', timetable.id), {
        ...timetable,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
    } catch (error) {
      console.error("Error adding timetable:", error);
    }
  };

  const updateTimetable = async (id, newTimetable) => {
    try {
      const existing = timetables.find(t => t.id === id);
      const oldDeptId = existing ? (existing._deptId || getDeptId(existing.department)) : null;
      const newDeptId = getDeptId(newTimetable.department);

      // If department changed, remove from old department's subcollection
      if (oldDeptId && oldDeptId !== newDeptId) {
        await deleteDoc(doc(db, 'departments', oldDeptId, 'timetables', id));
      }

      // Ensure new department document exists
      await setDoc(doc(db, 'departments', newDeptId), {
        name: newTimetable.department || 'General',
        updatedAt: serverTimestamp()
      }, { merge: true });

      // Update/Add timetable in subcollection
      await setDoc(doc(db, 'departments', newDeptId, 'timetables', id), {
        ...newTimetable,
        updatedAt: serverTimestamp()
      }, { merge: true });
    } catch (error) {
      console.error("Error updating timetable:", error);
    }
  };

  const deleteTimetable = async (id) => {
    try {
      const existing = timetables.find(t => t.id === id);
      const deptId = existing ? (existing._deptId || getDeptId(existing.department)) : 'general';
      
      await deleteDoc(doc(db, 'departments', deptId, 'timetables', id));
    } catch (error) {
      console.error("Error deleting timetable:", error);
    }
  };

  const findTimetable = (dept, prog, semester, section, shift) => {
    const deptId = getDeptId(dept);
    if (selectedDeptId !== deptId) {
      setSelectedDeptId(deptId);
    }

    return timetables.find(t => {
      const safeCompare = (a, b) => String(a || '').trim().toLowerCase() === String(b || '').trim().toLowerCase();
      
      const matchDept = safeCompare(t.department, dept);
      const matchProg = safeCompare(t.program, prog);
      const matchSem = safeCompare(t.semester, semester);
      const matchShift = safeCompare(t.shift, shift);
      
      const matchSec = !section || safeCompare(t.section, section) || safeCompare(t.section, 'None') || !t.section;

      return matchDept && matchProg && matchSem && matchShift && matchSec;
    });
  };

  const addNotification = async (notif) => {
    try {
      await setDoc(doc(db, 'notifications', String(notif.id)), notif);
    } catch (error) {
      console.error("Error adding notification:", error);
      throw error;
    }
  };

  const updateNotification = async (id, data) => {
    try {
      await setDoc(doc(db, 'notifications', String(id)), data, { merge: true });
    } catch (error) {
      console.error("Error updating notification:", error);
      throw error;
    }
  };

  const deleteNotification = async (id) => {
    try {
      await deleteDoc(doc(db, 'notifications', String(id)));
    } catch (error) {
      console.error("Error deleting notification:", error);
      throw error;
    }
  };

  return (
    <TimetableContext.Provider value={{
      timetables,
      totalTimetablesCount,
      selectedDeptId,
      setSelectedDeptId,
      getDeptId,
      addTimetable,
      updateTimetable,
      deleteTimetable,
      findTimetable,
      notifications,
      addNotification,
      updateNotification,
      deleteNotification,
    }}>
      {children}
    </TimetableContext.Provider>
  );
};

export const useTimetable = () => useContext(TimetableContext);
