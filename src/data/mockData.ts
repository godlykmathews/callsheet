export const mockCast = [
  {
    id: "1",
    name: "Maya Nair",
    character: "Leela",
    callTime: "05:45",
  },
  {
    id: "2",
    name: "Arun Das",
    character: "Ravi",
    callTime: "06:00",
  },
  {
    id: "3",
    name: "Anjali Paul",
    character: "Meera",
    callTime: "07:15",
  },
  {
    id: "4",
    name: "Rahul Varma",
    character: "Arjun",
    callTime: "08:30",
  },
  {
    id: "5",
    name: "Sara Thomas",
    character: "Nina",
    callTime: "09:00",
  },
  {
    id: "6",
    name: "Joel Kurian",
    character: "Dev",
    callTime: "10:00",
  },
];

export const mockScenes = [
  {
    id: "1",
    sceneNumber: "8",
    description: "Leela finds the letter",
    time: "07:15",
  },
  {
    id: "2",
    sceneNumber: "3A",
    description: "Packing the bag",
    time: "09:30",
  },
  {
    id: "3",
    sceneNumber: "11",
    description: "Leaving the house",
    time: "13:15",
  },
  {
    id: "4",
    sceneNumber: "12",
    description: "Meeting at the station",
    time: "15:30",
  },
  {
    id: "5",
    sceneNumber: "14",
    description: "Evening conversation",
    time: "17:00",
  },
];

export const mockCallSheets = [
  {
    id: "1",
    date: "2027-01-17",
    location: "Canal House, Kottayam",
    generalCallTime: "06:30",
    scenes: mockScenes.slice(0, 3),
    cast: mockCast.slice(0, 2),
  },
  {
    id: "2",
    date: "2027-01-18",
    location: "Lake Road, Kumarakom",
    generalCallTime: "05:45",
    scenes: mockScenes.slice(1, 5),
    cast: mockCast.slice(0, 3),
  },
  {
    id: "3",
    date: "2027-01-19",
    location: "Old Market, Kottayam",
    generalCallTime: "08:00",
    scenes: mockScenes,
    cast: mockCast,
  },
  {
    id: "4",
    date: "2027-01-20",
    location: "Hill View, Vagamon",
    generalCallTime: "07:15",
    scenes: mockScenes.slice(3, 5),
    cast: mockCast.slice(2, 6),
  },
];