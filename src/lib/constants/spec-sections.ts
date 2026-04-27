export interface SpecField {
  key: string;
  label: string;
  unit?: string;
  format?: "number" | "boolean" | "text";
  higherIsBetter: boolean | null;
}

export interface SpecSection {
  title: string;
  fields: SpecField[];
}

export const specSections: SpecSection[] = [
  {
    title: "Price",
    fields: [
      { key: "ex_showroom_price_lakhs", label: "Ex-Showroom Price", unit: "L", format: "number", higherIsBetter: false },
    ],
  },
  {
    title: "Motor & Drivetrain",
    fields: [
      { key: "motor_type", label: "Motor Type", format: "text", higherIsBetter: null },
      { key: "drive_type", label: "Drive Type", format: "text", higherIsBetter: null },
      { key: "transmission", label: "Transmission", format: "text", higherIsBetter: null },
      { key: "regenerative_braking", label: "Regenerative Braking", format: "boolean", higherIsBetter: null },
      { key: "v2l_support", label: "V2L (Vehicle to Load)", format: "boolean", higherIsBetter: null },
    ],
  },
  {
    title: "Range & Battery",
    fields: [
      { key: "battery_capacity_kwh", label: "Battery Capacity", unit: "kWh", format: "number", higherIsBetter: true },
      { key: "claimed_range_km", label: "Claimed Range", unit: "km", format: "number", higherIsBetter: true },
      { key: "real_world_range_km", label: "Real World Range", unit: "km", format: "number", higherIsBetter: true },
      { key: "battery_type", label: "Battery Type", format: "text", higherIsBetter: null },
    ],
  },
  {
    title: "Performance",
    fields: [
      { key: "power_bhp", label: "Power", unit: "bhp", format: "number", higherIsBetter: true },
      { key: "torque_nm", label: "Torque", unit: "Nm", format: "number", higherIsBetter: true },
      { key: "zero_to_hundred", label: "0-100 km/h", unit: "s", format: "number", higherIsBetter: false },
      { key: "top_speed_kmph", label: "Top Speed", unit: "km/h", format: "number", higherIsBetter: true },
    ],
  },
  {
    title: "Charging",
    fields: [
      { key: "ac_charge_time_hours", label: "AC Charge Time", unit: "hrs", format: "number", higherIsBetter: false },
      { key: "dc_fast_charge_time_min", label: "DC Fast Charge (0-80%)", unit: "min", format: "number", higherIsBetter: false },
      { key: "charge_port_type", label: "Charge Port", format: "text", higherIsBetter: null },
      { key: "home_charging_support", label: "Home Charging", format: "boolean", higherIsBetter: null },
    ],
  },
  {
    title: "Dimensions & Capacity",
    fields: [
      { key: "body_type", label: "Body Type", format: "text", higherIsBetter: null },
      { key: "seating_capacity", label: "Seating Capacity", format: "number", higherIsBetter: null },
      { key: "length_mm", label: "Length", unit: "mm", format: "number", higherIsBetter: null },
      { key: "width_mm", label: "Width", unit: "mm", format: "number", higherIsBetter: null },
      { key: "height_mm", label: "Height", unit: "mm", format: "number", higherIsBetter: null },
      { key: "wheelbase_mm", label: "Wheelbase", unit: "mm", format: "number", higherIsBetter: true },
      { key: "ground_clearance_mm", label: "Ground Clearance", unit: "mm", format: "number", higherIsBetter: true },
      { key: "boot_space_litres", label: "Boot Space", unit: "L", format: "number", higherIsBetter: true },
      { key: "kerb_weight_kg", label: "Kerb Weight", unit: "kg", format: "number", higherIsBetter: false },
      { key: "turning_radius_m", label: "Turning Radius", unit: "m", format: "number", higherIsBetter: false },
      { key: "doors", label: "Doors", format: "number", higherIsBetter: null },
    ],
  },
  {
    title: "Suspension & Brakes",
    fields: [
      { key: "front_suspension", label: "Front Suspension", format: "text", higherIsBetter: null },
      { key: "rear_suspension", label: "Rear Suspension", format: "text", higherIsBetter: null },
      { key: "front_brake", label: "Front Brakes", format: "text", higherIsBetter: null },
      { key: "rear_brake", label: "Rear Brakes", format: "text", higherIsBetter: null },
      { key: "tyre_size", label: "Tyre Size", format: "text", higherIsBetter: null },
      { key: "alloy_wheel_size_inches", label: "Alloy Wheel Size", unit: '"', format: "number", higherIsBetter: null },
    ],
  },
  {
    title: "Infotainment & Connectivity",
    fields: [
      { key: "infotainment_screen_inches", label: "Infotainment Screen", unit: '"', format: "number", higherIsBetter: true },
      { key: "instrument_cluster", label: "Instrument Cluster", format: "text", higherIsBetter: null },
      { key: "instrument_cluster_size_inches", label: "Cluster Size", unit: '"', format: "number", higherIsBetter: true },
      { key: "hud", label: "Heads-Up Display", format: "boolean", higherIsBetter: null },
      { key: "apple_carplay", label: "Apple CarPlay", format: "boolean", higherIsBetter: null },
      { key: "android_auto", label: "Android Auto", format: "boolean", higherIsBetter: null },
      { key: "built_in_navigation", label: "Built-in Navigation", format: "boolean", higherIsBetter: null },
      { key: "speaker_count", label: "Speakers", format: "number", higherIsBetter: true },
      { key: "speaker_brand", label: "Speaker Brand", format: "text", higherIsBetter: null },
      { key: "ota_updates", label: "OTA Updates", format: "boolean", higherIsBetter: null },
      { key: "has_connected_car", label: "Connected Car", format: "boolean", higherIsBetter: null },
    ],
  },
  {
    title: "Comfort & Convenience",
    fields: [
      { key: "auto_climate_control", label: "Auto Climate Control", format: "boolean", higherIsBetter: null },
      { key: "rear_ac_vents", label: "Rear AC Vents", format: "boolean", higherIsBetter: null },
      { key: "ventilated_seats", label: "Ventilated Seats", format: "boolean", higherIsBetter: null },
      { key: "heated_seats", label: "Heated Seats", format: "boolean", higherIsBetter: null },
      { key: "seat_material", label: "Seat Material", format: "text", higherIsBetter: null },
      { key: "electric_adjustable_driver_seat", label: "Electric Adjustable Driver Seat", format: "boolean", higherIsBetter: null },
      { key: "wireless_charging", label: "Wireless Charging", format: "boolean", higherIsBetter: null },
      { key: "usb_ports", label: "USB Ports", format: "number", higherIsBetter: true },
      { key: "cruise_control", label: "Cruise Control", format: "boolean", higherIsBetter: null },
      { key: "ambient_lighting", label: "Ambient Lighting", format: "boolean", higherIsBetter: null },
      { key: "power_tailgate", label: "Power Tailgate", format: "boolean", higherIsBetter: null },
      { key: "keyless_entry", label: "Keyless Entry", format: "boolean", higherIsBetter: null },
      { key: "push_button_start", label: "Push Button Start", format: "boolean", higherIsBetter: null },
      { key: "sunroof_type", label: "Sunroof Type", format: "text", higherIsBetter: null },
    ],
  },
  {
    title: "Exterior",
    fields: [
      { key: "headlight_type", label: "Headlight Type", format: "text", higherIsBetter: null },
      { key: "drl", label: "DRLs", format: "boolean", higherIsBetter: null },
      { key: "fog_lamps", label: "Fog Lamps", format: "boolean", higherIsBetter: null },
      { key: "auto_headlamps", label: "Auto Headlamps", format: "boolean", higherIsBetter: null },
      { key: "rain_sensing_wipers", label: "Rain Sensing Wipers", format: "boolean", higherIsBetter: null },
      { key: "rear_wiper", label: "Rear Wiper", format: "boolean", higherIsBetter: null },
      { key: "orvm_electric", label: "Electric ORVMs", format: "boolean", higherIsBetter: null },
      { key: "colors_available", label: "Colors Available", format: "text", higherIsBetter: null },
    ],
  },
  {
    title: "Safety",
    fields: [
      { key: "airbag_count", label: "Airbags", format: "number", higherIsBetter: true },
      { key: "has_adas", label: "ADAS", format: "boolean", higherIsBetter: null },
      { key: "abs_ebd", label: "ABS + EBD", format: "boolean", higherIsBetter: null },
      { key: "esc_esp", label: "ESC / ESP", format: "boolean", higherIsBetter: null },
      { key: "rear_camera", label: "Rear Camera", format: "boolean", higherIsBetter: null },
      { key: "camera_360", label: "360 Camera", format: "boolean", higherIsBetter: null },
      { key: "front_parking_sensors", label: "Front Parking Sensors", format: "boolean", higherIsBetter: null },
      { key: "rear_parking_sensors", label: "Rear Parking Sensors", format: "boolean", higherIsBetter: null },
      { key: "tpms", label: "TPMS", format: "boolean", higherIsBetter: null },
      { key: "hill_assist", label: "Hill Assist", format: "boolean", higherIsBetter: null },
      { key: "hill_descent_control", label: "Hill Descent Control", format: "boolean", higherIsBetter: null },
      { key: "isofix", label: "ISOFIX", format: "boolean", higherIsBetter: null },
    ],
  },
  {
    title: "Warranty",
    fields: [
      { key: "vehicle_warranty_years", label: "Vehicle Warranty", unit: "yrs", format: "number", higherIsBetter: true },
      { key: "vehicle_warranty_km", label: "Vehicle Warranty", unit: "km", format: "number", higherIsBetter: true },
      { key: "battery_warranty_years", label: "Battery Warranty", unit: "yrs", format: "number", higherIsBetter: true },
      { key: "battery_warranty_km", label: "Battery Warranty", unit: "km", format: "number", higherIsBetter: true },
    ],
  },
];
