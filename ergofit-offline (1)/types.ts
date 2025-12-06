export interface UserMeasurements {
  height: number; // cm
  monitorSize: number; // inch
  armrestHeight: number; // cm (seat to elbow)
  monitorTilt: number; // degrees
}

export interface ErgonomicMetrics {
  chairHeight: number; // cm
  deskHeight: number; // cm
  monitorHeight: number; // cm (top edge from floor)
  viewingDistance: number; // cm
  armrestHeight: number; // cm (from seat)
  seatDepth: number; // cm
}
