
import { Road, Signal, Bus } from './types';

export const TN_DISTRICTS = [
  "Ariyalur", "Chengalpattu", "Chennai", "Coimbatore", "Cuddalore", "Dharmapuri", 
  "Dindigul", "Erode", "Kallakurichi", "Kanchipuram", "Kanyakumari", "Karur", 
  "Krishnagiri", "Madurai", "Mayiladuthurai", "Nagapattinam", "Namakkal", 
  "Nilgiris", "Perambalur", "Pudukkottai", "Ramanathapuram", "Ranipet", 
  "Salem", "Sivaganga", "Tenkasi", "Thanjavur", "Theni", "Thoothukudi", 
  "Tiruchirappalli", "Tirunelveli", "Tirupathur", "Tiruppur", "Tiruvallur", 
  "Tiruvannamalai", "Tiruvarur", "Vellore", "Viluppuram", "Virudhunagar"
];

export const MOCK_ROADS: Road[] = [
  { id: '1', name: 'Mount Road (Anna Salai)', district: 'Chennai', city: 'Chennai', type: 'State Highway', width: 45, surface: 'Asphalt', condition: 85, capacity: 5000, lat: 13.06, lng: 80.25 },
  { id: '2', name: 'OMR (IT Corridor)', district: 'Chennai', city: 'Chennai', type: 'State Highway', width: 40, surface: 'Asphalt', condition: 92, capacity: 4500, lat: 12.91, lng: 80.23 },
  { id: '3', name: 'Avinashi Road', district: 'Coimbatore', city: 'Coimbatore', type: 'National Highway', width: 35, surface: 'Concrete', condition: 88, capacity: 4000, lat: 11.02, lng: 77.01 },
  { id: '4', name: 'Madurai Ring Road', district: 'Madurai', city: 'Madurai', type: 'District Road', width: 30, surface: 'Asphalt', condition: 75, capacity: 3000, lat: 9.93, lng: 78.12 },
];

export const MOCK_SIGNALS: Signal[] = [
  { id: 's1', roadId: '1', location: 'Gemini Flyover', currentStatus: 'GREEN', nextChange: 45, congestionLevel: 65 },
  { id: 's2', roadId: '1', location: 'Teynampet Junction', currentStatus: 'RED', nextChange: 20, congestionLevel: 80 },
  { id: 's3', roadId: '2', location: 'Sholinganallur Signal', currentStatus: 'RED', nextChange: 90, congestionLevel: 95 },
];

export const MOCK_BUSES: Bus[] = [
  { id: 'b1', routeNumber: '102', currentRoadId: '2', nextStop: 'Sholinganallur', eta: 5, lat: 12.92, lng: 80.23 },
  { id: 'b2', routeNumber: '570', currentRoadId: '2', nextStop: 'Navallur', eta: 12, lat: 12.89, lng: 80.23 },
  { id: 'b3', routeNumber: '21G', currentRoadId: '1', nextStop: 'Saidapet', eta: 3, lat: 13.02, lng: 80.24 },
];
