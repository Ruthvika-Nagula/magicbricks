export const propertyConfig = {
  Sale: {
    Apartment: [
      { id: 'bedrooms', label: 'Bedrooms', type: 'radio', options: ['1', '2', '3', '4+'] },
      { id: 'bathrooms', label: 'Bathrooms', type: 'radio', options: ['1', '2', '3', '4+'] },
      { id: 'balcony', label: 'Balcony', type: 'radio', options: ['1', '2', '3', '4+'] },
      { id: 'floor', label: 'Floor', type: 'input' },
      { id: 'parking', label: 'Parking', type: 'radio', options: ['1', '2', '3', '4+'] },
      { id: 'facing', label: 'Facing', type: 'dropdown', options: ['East', 'West', 'North', 'South'] },
      { id: 'furnishing', label: 'Furnishing', type: 'dropdown', options: ['Unfurnished', 'Semi Furnished', 'Fully Furnished'] },
    ],
    Villa: [
      { id: 'bedrooms', label: 'Bedrooms', type: 'radio', options: ['2', '3', '4', '5+'] },
      { id: 'bathrooms', label: 'Bathrooms', type: 'radio', options: ['2', '3', '4', '5+'] },
      { id: 'garden', label: 'Garden', type: 'checkbox' },
      { id: 'swimmingPool', label: 'Swimming Pool', type: 'checkbox' },
      { id: 'servantRoom', label: 'Servant Room', type: 'checkbox' },
      { id: 'parking', label: 'Parking', type: 'radio', options: ['1', '2', '3', '4+'] },
    ],
    'Independent House': [
      { id: 'bedrooms', label: 'Bedrooms', type: 'radio', options: ['2', '3', '4', '5+'] },
      { id: 'bathrooms', label: 'Bathrooms', type: 'radio', options: ['2', '3', '4', '5+'] },
      { id: 'garden', label: 'Garden', type: 'checkbox' },
      { id: 'parking', label: 'Parking', type: 'radio', options: ['1', '2', '3', '4+'] },
      { id: 'facing', label: 'Facing', type: 'dropdown', options: ['East', 'West', 'North', 'South'] },
    ],
    Plot: [
      { id: 'plotArea', label: 'Plot Area', type: 'input' },
      { id: 'facing', label: 'Facing', type: 'dropdown', options: ['East', 'West', 'North', 'South'] },
      { id: 'boundaryWall', label: 'Boundary Wall', type: 'checkbox' },
      { id: 'roadWidth', label: 'Road Width', type: 'dropdown', options: ['10 ft', '20 ft', '30 ft', '40 ft+'] },
    ],
    Office: [
      { id: 'floorNumber', label: 'Floor Number', type: 'input' },
      { id: 'totalFloors', label: 'Total Floors', type: 'input' },
      { id: 'cabins', label: 'Cabins', type: 'input' },
      { id: 'conferenceRooms', label: 'Conference Rooms', type: 'input' },
      { id: 'reception', label: 'Reception', type: 'checkbox' },
      { id: 'washroom', label: 'Washroom', type: 'checkbox' },
      { id: 'pantry', label: 'Pantry', type: 'checkbox' },
      { id: 'parking', label: 'Parking', type: 'radio', options: ['1', '2', '3', '4+'] },
    ],
    Shop: [
      { id: 'floorNumber', label: 'Floor Number', type: 'input' },
      { id: 'totalFloors', label: 'Total Floors', type: 'input' },
      { id: 'displayArea', label: 'Display Area', type: 'input' },
      { id: 'parking', label: 'Parking', type: 'radio', options: ['1', '2', '3', '4+'] },
      { id: 'facing', label: 'Facing', type: 'dropdown', options: ['East', 'West', 'North', 'South'] },
    ],
    Warehouse: [
      { id: 'floorNumber', label: 'Floor Number', type: 'input' },
      { id: 'totalFloors', label: 'Total Floors', type: 'input' },
      { id: 'loadingBay', label: 'Loading Bay', type: 'checkbox' },
      { id: 'parking', label: 'Parking', type: 'radio', options: ['1', '2', '3', '4+'] },
      { id: 'facing', label: 'Facing', type: 'dropdown', options: ['East', 'West', 'North', 'South'] },
    ],
    'Commercial Building': [
      { id: 'floorNumber', label: 'Floor Number', type: 'input' },
      { id: 'totalFloors', label: 'Total Floors', type: 'input' },
      { id: 'cabins', label: 'Cabins', type: 'input' },
      { id: 'conferenceRooms', label: 'Conference Rooms', type: 'input' },
      { id: 'parking', label: 'Parking', type: 'radio', options: ['1', '2', '3', '4+'] },
    ],
  },
  Rent: {
    Apartment: [
      { id: 'bedrooms', label: 'Bedrooms', type: 'radio', options: ['1', '2', '3', '4+'] },
      { id: 'bathrooms', label: 'Bathrooms', type: 'radio', options: ['1', '2', '3', '4+'] },
      { id: 'balcony', label: 'Balcony', type: 'radio', options: ['1', '2', '3', '4+'] },
      { id: 'floor', label: 'Floor', type: 'input' },
      { id: 'parking', label: 'Parking', type: 'radio', options: ['1', '2', '3', '4+'] },
      { id: 'furnishing', label: 'Furnishing', type: 'dropdown', options: ['Unfurnished', 'Semi Furnished', 'Fully Furnished'] },
    ],
    Villa: [
      { id: 'bedrooms', label: 'Bedrooms', type: 'radio', options: ['2', '3', '4', '5+'] },
      { id: 'bathrooms', label: 'Bathrooms', type: 'radio', options: ['2', '3', '4', '5+'] },
      { id: 'garden', label: 'Garden', type: 'checkbox' },
      { id: 'parking', label: 'Parking', type: 'radio', options: ['1', '2', '3', '4+'] },
      { id: 'facing', label: 'Facing', type: 'dropdown', options: ['East', 'West', 'North', 'South'] },
    ],
    Office: [
      { id: 'floorNumber', label: 'Floor Number', type: 'input' },
      { id: 'totalFloors', label: 'Total Floors', type: 'input' },
      { id: 'cabins', label: 'Cabins', type: 'input' },
      { id: 'parking', label: 'Parking', type: 'radio', options: ['1', '2', '3', '4+'] },
    ],
    Shop: [
      { id: 'floorNumber', label: 'Floor Number', type: 'input' },
      { id: 'totalFloors', label: 'Total Floors', type: 'input' },
      { id: 'displayArea', label: 'Display Area', type: 'input' },
      { id: 'facing', label: 'Facing', type: 'dropdown', options: ['East', 'West', 'North', 'South'] },
    ],
    PG: [
      { id: 'roomType', label: 'Room Type', type: 'dropdown', options: ['Single', 'Double', 'Triple', 'Shared'] },
      { id: 'furnishing', label: 'Furnishing', type: 'dropdown', options: ['Unfurnished', 'Semi Furnished', 'Fully Furnished'] },
      { id: 'parking', label: 'Parking', type: 'radio', options: ['1', '2', '3', '4+'] },
    ],
    Hostel: [
      { id: 'bedrooms', label: 'Bedrooms', type: 'radio', options: ['2', '3', '4', '6+'] },
      { id: 'bathrooms', label: 'Bathrooms', type: 'radio', options: ['2', '3', '4', '6+'] },
      { id: 'furnishing', label: 'Furnishing', type: 'dropdown', options: ['Unfurnished', 'Semi Furnished', 'Fully Furnished'] },
    ],
    'Builder Floor': [
      { id: 'bedrooms', label: 'Bedrooms', type: 'radio', options: ['2', '3', '4', '5+'] },
      { id: 'bathrooms', label: 'Bathrooms', type: 'radio', options: ['2', '3', '4', '5+'] },
      { id: 'parking', label: 'Parking', type: 'radio', options: ['1', '2', '3', '4+'] },
    ],
  },
  'PG / Hostel': {
    PG: [
      { id: 'roomType', label: 'Room Type', type: 'dropdown', options: ['Single', 'Double', 'Triple', 'Shared'] },
      { id: 'gender', label: 'Gender', type: 'dropdown', options: ['Boys', 'Girls', 'Unisex'] },
      { id: 'furnishing', label: 'Furnishing', type: 'dropdown', options: ['Unfurnished', 'Semi Furnished', 'Fully Furnished'] },
    ],
    Hostel: [
      { id: 'bedrooms', label: 'Bedrooms', type: 'radio', options: ['2', '3', '4', '6+'] },
      { id: 'bathrooms', label: 'Bathrooms', type: 'radio', options: ['2', '3', '4', '6+'] },
      { id: 'meals', label: 'Meals', type: 'checkbox' },
      { id: 'laundry', label: 'Laundry', type: 'checkbox' },
    ],
    'Shared Room': [
      { id: 'occupancy', label: 'Occupancy', type: 'dropdown', options: ['2 Sharing', '3 Sharing', '4 Sharing'] },
      { id: 'furnishing', label: 'Furnishing', type: 'dropdown', options: ['Unfurnished', 'Semi Furnished', 'Fully Furnished'] },
    ],
  },
}

export const purposeOptions = ['Sale', 'Rent / Lease', 'PG / Hostel']
export const propertyTypeOptions = {
  Sale: ['Apartment', 'Villa', 'Independent House', 'Plot', 'Office', 'Shop', 'Warehouse', 'Commercial Building'],
  'Rent / Lease': ['Apartment', 'Villa', 'Office', 'Shop', 'PG', 'Hostel', 'Builder Floor'],
  'PG / Hostel': ['PG', 'Hostel', 'Shared Room'],
}

export const locationOptions = {
  cities: ['Mumbai', 'Delhi', 'Bengaluru', 'Pune', 'Hyderabad', 'Chennai'],
  landZones: ['Residential', 'Commercial', 'Industrial', 'Mixed Use'],
}

export const areaFields = [
  { id: 'carpetArea', label: 'Carpet Area', unitKey: 'areaUnit' },
  { id: 'builtUpArea', label: 'Built-up Area', unitKey: 'areaUnit' },
  { id: 'superBuiltUpArea', label: 'Super Built-up Area', unitKey: 'areaUnit' },
  { id: 'plotArea', label: 'Plot Area', unitKey: 'areaUnit' },
]

export const availabilityOptions = ['Ready to Move', 'Under Construction', 'Immediately', 'Within 3 Months', 'Within 6 Months']
export const priceFields = [
  { id: 'expectedPrice', label: 'Expected Price' },
  { id: 'bookingAmount', label: 'Booking Amount' },
  { id: 'maintenance', label: 'Maintenance' },
  { id: 'tokenAmount', label: 'Token Amount' },
]
