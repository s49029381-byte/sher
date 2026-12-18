/*
# Create car sales tables (single-tenant, no auth)

1. Plain-English summary
   This builds the storage for a car dealership website. It creates two tables:
   - `cars` holds every vehicle listed for sale (name, brand, price, photos, specs like fuel type, transmission, and seats, mileage driven, seller notes, and whether it is featured on the homepage).
   - `inquiries` holds messages customers send from the website (which car they asked about, which buying method they chose, their name, phone, email, message, and whether the dealership has contacted them back).

2. New Tables
   - `cars`
     - `id` (uuid, primary key)
     - `name` (text, not null) - car title, e.g. "Swift VXI"
     - `brand` (text, not null) - manufacturer, e.g. "Maruti Suzuki"
     - `model_year` (integer, not null)
     - `price` (numeric, not null) - selling price in rupees
     - `fuel_type` (text, not null) - Petrol / Diesel / Electric / CNG / Hybrid
     - `transmission` (text, not null) - Manual / Automatic
     - `seats` (integer, not null)
     - `km_driven` (integer, not null) - odometer reading for used cars
     - `condition` (text, not null) - "New" or "Used"
     - `image_url` (text, not null) - main photo
     - `description` (text) - seller notes
     - `featured` (boolean, default false) - shown on homepage highlights
     - `created_at` (timestamp)
   - `inquiries`
     - `id` (uuid, primary key)
     - `car_id` (uuid, nullable, links to the car being asked about)
     - `buying_method` (text, not null) - "Full Payment", "Car Loan / EMI", "Exchange", "Test Drive", "General"
     - `name` (text, not null)
     - `phone` (text, not null)
     - `email` (text)
     - `message` (text)
     - `status` (text, default 'new') - new / contacted / closed
     - `created_at` (timestamp)

3. Security
   - Row Level Security is enabled on both tables.
   - The site has no sign-in, so anyone can read the car listings (data is intentionally public) and anyone can submit an inquiry.
   - Inquiry rows cannot be read back through the public website (only the dealership can), so only INSERT is granted on inquiries.
   - Policies: public SELECT on cars; public INSERT on inquiries (phone number required so the dealer can call back).
   - Grants: SELECT on cars to anon + authenticated; INSERT (specific columns) on inquiries to anon + authenticated.

4. Notes
   - No user accounts are involved, so no user_id columns or auth.uid() checks.
   - Seed data is inserted for 9 cars across Sedan / SUV / Hatchback body styles using real photo URLs from stock photos.
*/

CREATE TABLE IF NOT EXISTS cars (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  brand text NOT NULL,
  body_type text NOT NULL DEFAULT 'Hatchback',
  model_year integer NOT NULL,
  price numeric NOT NULL,
  fuel_type text NOT NULL,
  transmission text NOT NULL,
  seats integer NOT NULL,
  km_driven integer NOT NULL DEFAULT 0,
  condition text NOT NULL DEFAULT 'Used',
  image_url text NOT NULL,
  description text,
  featured boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  car_id uuid REFERENCES cars(id) ON DELETE SET NULL,
  buying_method text NOT NULL DEFAULT 'General',
  name text NOT NULL,
  phone text NOT NULL,
  email text,
  message text,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE cars ENABLE ROW LEVEL SECURITY;
ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON cars TO anon, authenticated;
GRANT INSERT (car_id, buying_method, name, phone, email, message) ON inquiries TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can view car listings" ON cars;
CREATE POLICY "Anyone can view car listings"
ON cars FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Anyone can submit an inquiry" ON inquiries;
CREATE POLICY "Anyone can submit an inquiry"
ON inquiries FOR INSERT
TO anon, authenticated
WITH CHECK (true);

INSERT INTO cars (name, brand, body_type, model_year, price, fuel_type, transmission, seats, km_driven, condition, image_url, description, featured) VALUES
('Swift VXi', 'Maruti Suzuki', 'Hatchback', 2023, 585000, 'Petrol', 'Manual', 5, 12400, 'Used', 'https://images.pexels.com/photos/33327689/pexels-photo-33327689.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'Single owner, showroom condition, all service records available. Perfect first car with excellent mileage.', true),
('Creta SX(O)', 'Hyundai', 'SUV', 2022, 1495000, 'Diesel', 'Automatic', 5, 28500, 'Used', 'https://images.pexels.com/photos/37764834/pexels-photo-37764834.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'Top-end variant with sunroof, loaded with features. Smooth automatic diesel, family owned.', true),
('City ZX CVT', 'Honda', 'Sedan', 2021, 1275000, 'Petrol', 'Automatic', 5, 34800, 'Used', 'https://images.pexels.com/photos/10358232/pexels-photo-10358232.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'Well maintained Honda City with leather seats and Honda sensing safety pack. New tyres all around.', true),
('G80 Sport', 'Genesis', 'Sedan', 2023, 6850000, 'Petrol', 'Automatic', 5, 8200, 'Used', 'https://images.pexels.com/photos/29566875/pexels-photo-29566875.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'Imported luxury sedan under warranty. Panoramic sunroof, adaptive cruise, premium sound system.', false),
('Thar LX 4x4', 'Mahindra', 'SUV', 2022, 1650000, 'Diesel', 'Manual', 4, 18900, 'Used', 'https://images.pexels.com/photos/2920064/pexels-photo-2920064.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'Hard-top Thar with convertible option. Never used off-road, immaculate condition.', true),
('Baleno Zeta CNG', 'Maruti Suzuki', 'Hatchback', 2023, 799000, 'CNG', 'Manual', 5, 9600, 'Used', 'https://images.pexels.com/photos/17624317/pexels-photo-17624317.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'Company-fitted CNG kit with dual fuel economy. Ideal for daily commute and city driving.', false),
('Fortuner 4x2 AT', 'Toyota', 'SUV', 2020, 3250000, 'Diesel', 'Automatic', 7, 62400, 'Used', 'https://images.pexels.com/photos/17612417/pexels-photo-17612417.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'Flagship Toyota SUV, highway mileage, fully serviced at authorised centre. Third row barely used.', false),
('i20 Asta Turbo', 'Hyundai', 'Hatchback', 2022, 985000, 'Petrol', 'Manual', 5, 21300, 'Used', 'https://images.pexels.com/photos/19923026/pexels-photo-19923026.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'Turbo-petrol premium hatchback with DCT-ready engine, Bose sound system and connected car tech.', false),
('EV6 GT Line', 'Kia', 'SUV', 2023, 5990000, 'Electric', 'Automatic', 5, 14500, 'Used', 'https://images.pexels.com/photos/39211565/pexels-photo-39211565.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'Electric crossover with 528 km range, 800V fast charging and full ADAS safety suite.', false);
