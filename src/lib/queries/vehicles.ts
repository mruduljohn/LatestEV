import { createClient } from "@/lib/supabase/client";

export interface Vehicle {
  id: string;
  slug: string;
  brand: string;
  model: string;
  variant: string | null;
  body_type: string | null;
  image_url: string | null;
  ex_showroom_price_lakhs: number | null;

  // Motor & Drivetrain
  motor_type: string | null;
  drive_type: string | null;
  transmission: string | null;
  regenerative_braking: boolean | null;
  v2l_support: boolean | null;

  // Range & Battery
  battery_capacity_kwh: number | null;
  claimed_range_km: number | null;
  real_world_range_km: number | null;
  battery_type: string | null;

  // Performance
  power_kw: number | null;
  power_bhp: number | null;
  torque_nm: number | null;
  zero_to_hundred: number | null;
  top_speed_kmph: number | null;

  // Charging
  ac_charge_time_hours: number | null;
  dc_fast_charge_time_min: number | null;
  charge_port_type: string | null;
  home_charging_support: boolean | null;

  // Dimensions & Capacity
  seating_capacity: number | null;
  length_mm: number | null;
  width_mm: number | null;
  height_mm: number | null;
  wheelbase_mm: number | null;
  ground_clearance_mm: number | null;
  boot_space_litres: number | null;
  kerb_weight_kg: number | null;
  turning_radius_m: number | null;
  doors: number | null;

  // Suspension & Brakes
  front_suspension: string | null;
  rear_suspension: string | null;
  front_brake: string | null;
  rear_brake: string | null;
  tyre_size: string | null;
  alloy_wheel_size_inches: number | null;

  // Infotainment & Connectivity
  infotainment_screen_inches: number | null;
  instrument_cluster: string | null;
  instrument_cluster_size_inches: number | null;
  hud: boolean | null;
  apple_carplay: boolean | null;
  android_auto: boolean | null;
  built_in_navigation: boolean | null;
  speaker_count: number | null;
  speaker_brand: string | null;
  ota_updates: boolean | null;
  has_connected_car: boolean | null;

  // Comfort & Convenience
  auto_climate_control: boolean | null;
  rear_ac_vents: boolean | null;
  ventilated_seats: boolean | null;
  heated_seats: boolean | null;
  seat_material: string | null;
  electric_adjustable_driver_seat: boolean | null;
  wireless_charging: boolean | null;
  usb_ports: number | null;
  cruise_control: boolean | null;
  ambient_lighting: boolean | null;
  power_tailgate: boolean | null;
  keyless_entry: boolean | null;
  push_button_start: boolean | null;
  sunroof_type: string | null;

  // Exterior
  headlight_type: string | null;
  drl: boolean | null;
  fog_lamps: boolean | null;
  auto_headlamps: boolean | null;
  rain_sensing_wipers: boolean | null;
  rear_wiper: boolean | null;
  orvm_electric: boolean | null;
  colors_available: string | null;

  // Safety
  airbag_count: number | null;
  has_adas: boolean | null;
  abs_ebd: boolean | null;
  esc_esp: boolean | null;
  rear_camera: boolean | null;
  camera_360: boolean | null;
  front_parking_sensors: boolean | null;
  rear_parking_sensors: boolean | null;
  tpms: boolean | null;
  hill_assist: boolean | null;
  hill_descent_control: boolean | null;
  isofix: boolean | null;

  // Warranty
  vehicle_warranty_years: number | null;
  vehicle_warranty_km: number | null;
  battery_warranty_years: number | null;
  battery_warranty_km: number | null;

  is_available: boolean;
  [key: string]: string | number | boolean | null;
}

export async function getVehicles(): Promise<Vehicle[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("vehicles")
    .select("*")
    .eq("is_available", true)
    .order("brand", { ascending: true });

  if (error) throw error;
  return data as Vehicle[];
}

export async function getVehicleBySlug(
  slug: string
): Promise<Vehicle | null> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("vehicles")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error) return null;
  return data as Vehicle;
}

export async function getVehiclePair(
  slug1: string,
  slug2: string
): Promise<[Vehicle | null, Vehicle | null]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("vehicles")
    .select("*")
    .in("slug", [slug1, slug2]);

  if (error) return [null, null];

  const vehicles = data as Vehicle[];
  const car1 = vehicles.find((v) => v.slug === slug1) ?? null;
  const car2 = vehicles.find((v) => v.slug === slug2) ?? null;
  return [car1, car2];
}
