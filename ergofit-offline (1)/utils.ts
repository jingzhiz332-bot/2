import { UserMeasurements, ErgonomicMetrics } from './types';

export const calculateErgonomics = (measurements: UserMeasurements): ErgonomicMetrics => {
  const { height, monitorSize, armrestHeight: inputArmrestHeight } = measurements;

  // Ratios (based on BIFMA G1 and anthropometric data)
  
  // Chair Height (Popliteal height + shoe allowance): ~0.27 of height
  const chairHeight = Math.round(height * 0.27); 

  // Seat Depth (Buttock-popliteal length): ~0.26 of height
  const seatDepth = Math.round(height * 0.26);

  // Elbow Height (from seat)
  // If user adjusts the slider, use that, otherwise default estimate
  const armrestHeight = inputArmrestHeight ?? Math.round(height * 0.16);

  // Desk Height (Elbow height from floor): Chair Height + Armrest Height
  const deskHeight = chairHeight + armrestHeight;

  // Monitor Top Height (Eye level sitting):
  // Sitting Eye Height is approx Chair Height + (Height * 0.46)
  const eyeLevelSeated = chairHeight + (height * 0.46);
  // Monitor top should be at or slightly below eye level
  const monitorHeight = Math.round(eyeLevelSeated);

  // Viewing Distance: Typically arm's length, 50-75cm.
  const baseDistance = 50;
  // Add distance for larger screens to avoid pixelation and reduce eye strain
  const monitorFactor = (monitorSize - 20) * 1.5; 
  const viewingDistance = Math.round(Math.max(baseDistance, baseDistance + monitorFactor));

  return {
    chairHeight,
    deskHeight,
    monitorHeight,
    viewingDistance,
    armrestHeight,
    seatDepth
  };
};
