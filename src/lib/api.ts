import axios from "axios";

// API Base URL (FastAPI backend)
const API_BASE_URL = "http://localhost:8000/api";

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 5000,
});

export interface Location {
  lat: number;
  lng: number;
}

export interface ComplaintUpdate {
  date: string;
  status: "Submitted" | "Assigned" | "In Progress" | "Resolved" | "Rejected";
  message: string;
}

export interface Complaint {
  id: string;
  title: string;
  description: string;
  category: string;
  status: "Submitted" | "Assigned" | "In Progress" | "Resolved" | "Rejected";
  severity: "Low" | "Medium" | "High" | "Critical";
  location: Location;
  address: string;
  citizenName: string;
  date: string;
  department: string;
  updates: ComplaintUpdate[];
}

export interface ChatMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: string;
}

// Initial Mock Data
const INITIAL_COMPLAINTS: Complaint[] = [
  {
    id: "COMP-2026-001",
    title: "Main Street Pothole Hazard",
    description: "Extremely deep pothole near the intersection of 5th Ave and Main St. Causing vehicles to swerve dangerously into the opposite lane.",
    category: "Infrastructure",
    status: "In Progress",
    severity: "High",
    location: { lat: 37.7749, lng: -122.4194 },
    address: "5th Ave & Main St, San Francisco, CA",
    citizenName: "Sarah Jenkins",
    date: "2026-06-28T10:30:00Z",
    department: "Public Works",
    updates: [
      { date: "2026-06-28T10:30:00Z", status: "Submitted", message: "Complaint received by system and queued for verification." },
      { date: "2026-06-29T09:15:00Z", status: "Assigned", message: "Assigned to Public Works Road Maintenance Crew B." },
      { date: "2026-06-30T14:00:00Z", status: "In Progress", message: "Inspection complete. Repair scheduled for completion by end of week." }
    ]
  },
  {
    id: "COMP-2026-002",
    title: "Broken Streetlight on Elm St",
    description: "The street light in front of house #142 Elm Street has been flickering or completely dark for the past 3 nights, leaving the sidewalk pitch black.",
    category: "Utilities",
    status: "Submitted",
    severity: "Low",
    location: { lat: 37.7833, lng: -122.4167 },
    address: "142 Elm St, San Francisco, CA",
    citizenName: "Marcus Vance",
    date: "2026-07-01T21:45:00Z",
    department: "Utilities & Power",
    updates: [
      { date: "2026-07-01T21:45:00Z", status: "Submitted", message: "Complaint submitted successfully." }
    ]
  },
  {
    id: "COMP-2026-003",
    title: "Illegal Dump Site in Park Ravine",
    description: "Several bags of construction debris, a broken mattress, and chemical canisters dumped unlawfully in the nature park ravine behind the recreational center.",
    category: "Environment",
    status: "Assigned",
    severity: "Critical",
    location: { lat: 37.7599, lng: -122.4368 },
    address: "Oak Valley Nature Park, San Francisco, CA",
    citizenName: "Elena Rostova",
    date: "2026-06-30T08:00:00Z",
    department: "Environmental Protection",
    updates: [
      { date: "2026-06-30T08:00:00Z", status: "Submitted", message: "Emergency environmental complaint filed." },
      { date: "2026-06-30T11:30:00Z", status: "Assigned", message: "Transferred immediately to Environmental Hazard Cleanup unit." }
    ]
  },
  {
    id: "COMP-2026-004",
    title: "Water Main Leak",
    description: "Clean water bubbling up through the sidewalk cracks in front of the public library. Water is running down the gutter continuously.",
    category: "Utilities",
    status: "Resolved",
    severity: "Medium",
    location: { lat: 37.7785, lng: -122.4115 },
    address: "100 Larkin St, San Francisco, CA",
    citizenName: "David Kim",
    date: "2026-06-25T13:10:00Z",
    department: "Water Department",
    updates: [
      { date: "2026-06-25T13:10:00Z", status: "Submitted", message: "Water leak reported." },
      { date: "2026-06-25T14:50:00Z", status: "Assigned", message: "Emergency response team dispatched." },
      { date: "2026-06-26T02:00:00Z", status: "In Progress", message: "Main valve shut down and crack repaired. Sidewalk concrete patch in progress." },
      { date: "2026-06-27T17:00:00Z", status: "Resolved", message: "Leak fully sealed. Concrete set and cleaned. Area restored." }
    ]
  }
];

// Local Storage Helper Database
class LocalDB {
  static getComplaints(): Complaint[] {
    if (typeof window === "undefined") return INITIAL_COMPLAINTS;
    const stored = localStorage.getItem("guardianos_complaints");
    if (!stored) {
      localStorage.setItem("guardianos_complaints", JSON.stringify(INITIAL_COMPLAINTS));
      return INITIAL_COMPLAINTS;
    }
    return JSON.parse(stored);
  }

  static saveComplaints(complaints: Complaint[]) {
    if (typeof window !== "undefined") {
      localStorage.setItem("guardianos_complaints", JSON.stringify(complaints));
    }
  }

  static getMessages(): ChatMessage[] {
    if (typeof window === "undefined") return [];
    const stored = localStorage.getItem("guardianos_chat");
    if (!stored) {
      const initial: ChatMessage[] = [
        { id: "1", sender: "ai", text: "Hello! I am your GuardianOS AI Assistant. You can ask me questions about public services, file a complaint, or check the status of your existing requests. How can I help you today?", timestamp: new Date().toISOString() }
      ];
      localStorage.setItem("guardianos_chat", JSON.stringify(initial));
      return initial;
    }
    return JSON.parse(stored);
  }

  static saveMessages(messages: ChatMessage[]) {
    if (typeof window !== "undefined") {
      localStorage.setItem("guardianos_chat", JSON.stringify(messages));
    }
  }
}

// API Services
export const api = {
  // Authentication Mock (Saves current session role to localStorage)
  getCurrentUser: () => {
    if (typeof window === "undefined") return { role: "citizen", name: "Guest User" };
    const stored = localStorage.getItem("guardianos_user");
    return stored ? JSON.parse(stored) : { role: "citizen", name: "Aariz Khan" };
  },

  setCurrentUser: (role: "citizen" | "admin" | "department", name: string) => {
    const user = { role, name };
    localStorage.setItem("guardianos_user", JSON.stringify(user));
    return user;
  },

  // Complaints CRUD
  getComplaints: async (): Promise<Complaint[]> => {
    try {
      const response = await axiosInstance.get("/complaints");
      return response.data;
    } catch (error) {
      console.warn("FastAPI backend connection failed. Falling back to local storage.", error);
      return LocalDB.getComplaints();
    }
  },

  getComplaintById: async (id: string): Promise<Complaint | undefined> => {
    try {
      const response = await axiosInstance.get(`/complaints/${id}`);
      return response.data;
    } catch (error) {
      return LocalDB.getComplaints().find((c) => c.id === id);
    }
  },

  createComplaint: async (complaintData: Omit<Complaint, "id" | "date" | "status" | "updates">): Promise<Complaint> => {
    const newComplaint: Complaint = {
      ...complaintData,
      id: `COMP-2026-${Math.floor(100 + Math.random() * 900)}`,
      date: new Date().toISOString(),
      status: "Submitted",
      updates: [
        {
          date: new Date().toISOString(),
          status: "Submitted",
          message: "Complaint registered in database and assigned verification queue.",
        },
      ],
    };

    try {
      const response = await axiosInstance.post("/complaints", newComplaint);
      return response.data;
    } catch (error) {
      const current = LocalDB.getComplaints();
      const updated = [newComplaint, ...current];
      LocalDB.saveComplaints(updated);
      return newComplaint;
    }
  },

  updateComplaintStatus: async (
    id: string,
    status: Complaint["status"],
    message: string
  ): Promise<Complaint> => {
    const update = { date: new Date().toISOString(), status, message };
    try {
      const response = await axiosInstance.patch(`/complaints/${id}`, { status, update });
      return response.data;
    } catch (error) {
      const complaints = LocalDB.getComplaints();
      const idx = complaints.findIndex((c) => c.id === id);
      if (idx !== -1) {
        complaints[idx].status = status;
        complaints[idx].updates.push(update);
        LocalDB.saveComplaints(complaints);
        return complaints[idx];
      }
      throw new Error("Complaint not found");
    }
  },

  // AI Chat Messages
  getChatMessages: async (): Promise<ChatMessage[]> => {
    try {
      const response = await axiosInstance.get("/chat/messages");
      return response.data;
    } catch (error) {
      return LocalDB.getMessages();
    }
  },

  sendChatMessage: async (text: string): Promise<ChatMessage[]> => {
    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      sender: "user",
      text,
      timestamp: new Date().toISOString(),
    };

    const currentMsgs = LocalDB.getMessages();
    const updatedWithUser = [...currentMsgs, userMsg];
    LocalDB.saveMessages(updatedWithUser);

    try {
      const response = await axiosInstance.post("/chat/send", { text });
      const aiResponseMsg: ChatMessage = {
        id: Math.random().toString(),
        sender: "ai",
        text: response.data.reply,
        timestamp: new Date().toISOString(),
      };
      const finalMsgs = [...updatedWithUser, aiResponseMsg];
      LocalDB.saveMessages(finalMsgs);
      return finalMsgs;
    } catch (error) {
      // Simulate AI response response when FastAPI is offline
      const reply = getAIResponseFallback(text);
      const aiResponseMsg: ChatMessage = {
        id: Math.random().toString(),
        sender: "ai",
        text: reply,
        timestamp: new Date().toISOString(),
      };
      const finalMsgs = [...updatedWithUser, aiResponseMsg];
      LocalDB.saveMessages(finalMsgs);
      return finalMsgs;
    }
  },

  clearChat: () => {
    const initial: ChatMessage[] = [
      { id: "1", sender: "ai", text: "Hello! I am your GuardianOS AI Assistant. You can ask me questions about public services, file a complaint, or check the status of your existing requests. How can I help you today?", timestamp: new Date().toISOString() }
    ];
    LocalDB.saveMessages(initial);
    return initial;
  }
};

function getAIResponseFallback(text: string): string {
  const query = text.toLowerCase();
  if (query.includes("pothole") || query.includes("road") || query.includes("street")) {
    return "To report a pothole or road damage, please go to the **Submit Complaint** page and select the **Infrastructure** category. Be sure to provide the exact street address or pin the location on our interactive map so our road maintenance crews can dispatch promptly.";
  }
  if (query.includes("status") || query.includes("track") || query.includes("comp-")) {
    return "You can check the real-time status and chronological history of any filed complaint by navigating to the **Complaint Tracking** dashboard. Entering your ticket ID (e.g. COMP-2026-001) will show you the exact team assigned, current status, and crew updates.";
  }
  if (query.includes("water") || query.includes("leak") || query.includes("utility")) {
    return "Water leaks and critical utility failures should be logged under **Utilities**. If there is an active street flooding emergency, you can mark the severity as **Critical** which flags the ticket for immediate department response within 2 hours.";
  }
  return "Thank you for reaching out to GuardianOS citizen services. I am equipped to guide you through filing infrastructure repairs, reporting municipal issues, tracking department responsiveness, and analyzing urban health. Let me know if you would like me to draft a complaint for you!";
}
