const landmarks = ['Main Entrance', 'Library Entrance', 'North Stairwell'];

const rooms = {
  '101': { room: '101', name: 'Science Lab', floor: '1', building: 'A', position: 'room-101', stepsByStart: {
    'Main Entrance': ['Enter Building A through the Main Entrance.', 'Walk straight to the North Stairwell.', 'Stay on Floor 1 and follow the blue hallway signs.', 'Room 101 is on your right, beside the science display.'],
    'Library Entrance': ['Leave the library entrance and follow the blue signs toward Building A.', 'Continue past the main office to the North Stairwell.', 'Stay on Floor 1 and follow the blue hallway signs.', 'Room 101 is on your right, beside the science display.'],
    'North Stairwell': ['From the North Stairwell, stay on Floor 1.', 'Follow the blue hallway signs toward the science display.', 'Room 101 is on your right, beside the science display.']
  } },
  '204': { room: '204', name: 'Math Room', floor: '2', building: 'A', position: 'room-204', stepsByStart: {
    'Main Entrance': ['Enter Building A through the Main Entrance.', 'Walk to the North Stairwell and go up one floor.', 'Turn left at the blue hallway signs.', 'Room 204 is the second door on your left.'],
    'Library Entrance': ['Leave the library entrance and follow the blue signs toward Building A.', 'Continue to the North Stairwell and go up one floor.', 'Turn left at the blue hallway signs.', 'Room 204 is the second door on your left.'],
    'North Stairwell': ['From the North Stairwell, go up one floor.', 'Turn left at the blue hallway signs.', 'Room 204 is the second door on your left.']
  } },
  '305': { room: '305', name: 'Art Studio', floor: '3', building: 'A', position: 'room-305', stepsByStart: {
    'Main Entrance': ['Enter Building A through the Main Entrance.', 'Walk to the North Stairwell and go up two floors.', 'Turn right at the art hallway sign.', 'Room 305 is at the end of the hall beside the windows.'],
    'Library Entrance': ['Leave the library entrance and follow the blue signs toward Building A.', 'Continue to the North Stairwell and go up two floors.', 'Turn right at the art hallway sign.', 'Room 305 is at the end of the hall beside the windows.'],
    'North Stairwell': ['From the North Stairwell, go up two floors.', 'Turn right at the art hallway sign.', 'Room 305 is at the end of the hall beside the windows.']
  } },
  'A12': { room: 'A12', name: 'Computer Lab', floor: '1', building: 'B', position: 'room-a12', stepsByStart: {
    'Main Entrance': ['Enter Building A through the Main Entrance.', 'Follow the green signs through the connecting hall to Building B.', 'Walk past the library desk to the east hallway.', 'Room A12 is the first room on your right.'],
    'Library Entrance': ['Enter Building B through the Library Entrance.', 'Walk past the library desk to the east hallway.', 'Follow the green hallway signs on Floor 1.', 'Room A12 is the first room on your right.'],
    'North Stairwell': ['From the North Stairwell, stay on Floor 1 and follow the green connecting-hall signs.', 'Enter Building B and walk past the library desk.', 'Room A12 is the first room on your right.']
  } }
};

function getRoomDirections(roomId, start) {
  const room = rooms[roomId];
  if (!room || !landmarks.includes(start)) return null;
  const { stepsByStart, ...publicRoom } = room;
  return { ...publicRoom, steps: stepsByStart[start] };
}

module.exports = { landmarks, rooms, getRoomDirections };
