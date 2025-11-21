
export interface UserInfo {
  id: number;
  name: string;
  phone: string;
}

export interface AssignmentCreateRequest {
  tripId: number;
  driverId: number;
  dispatcherId: number;
  checklistOk: boolean;
}

export interface Assignment {
  id: number;
  tripId: number;
  driver: UserInfo;
  dispatcher: UserInfo;
  checklistOk: boolean;
  assignedAt: string;
}