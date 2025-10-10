-- Insert sample customers
INSERT INTO public.customers (name, phone, email) VALUES
  ('John Smith', '555-0123', 'john.smith@email.com'),
  ('Sarah Johnson', '555-0124', 'sarah.j@email.com'),
  ('Mike Chen', '555-0125', 'mike.chen@email.com'),
  ('Lisa Rodriguez', '555-0126', 'lisa.r@email.com')
ON CONFLICT DO NOTHING;

-- Insert sample jobs
INSERT INTO public.jobs (
  customer_name, phone_number, vehicle_year, vehicle_make, vehicle_model,
  license_plate, service_description, additional_notes, estimated_cost, status
) VALUES
  ('John Smith', '555-0123', '2018', 'Toyota', 'Camry', 'ABC-1234', 'Oil change + brake inspection', 'Customer mentioned squeaking noise from front left', 85.00, 'waiting'),
  ('Sarah Johnson', '555-0124', '2020', 'Honda', 'Civic', '555-0124', 'Replace brake pads', NULL, 250.00, 'in_progress'),
  ('Mike Chen', '555-0125', '2019', 'Ford', 'F-150', 'XYZ-5678', 'Engine diagnostic - check engine light', NULL, 120.00, 'in_progress'),
  ('Lisa Rodriguez', '555-0126', '2021', 'Subaru', 'Outback', 'LMN-9012', 'Tire rotation + alignment', NULL, 95.00, 'completed')
ON CONFLICT DO NOTHING;
