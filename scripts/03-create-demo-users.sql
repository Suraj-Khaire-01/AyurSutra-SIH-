-- Create demo users for testing AyurSutra system
INSERT INTO users (id, email, password_hash, first_name, last_name, role, phone, created_at, updated_at) VALUES
-- Demo patient (password: demo123)
('patient_demo', 'patient@demo.com', '$2a$10$rOzJqQZQZQZQZQZQZQZQZOzJqQZQZQZQZQZQZQZQZOzJqQZQZQZQZQ', 'Priya', 'Sharma', 'patient', '+91-9876543210', NOW(), NOW()),

-- Demo therapist (password: demo123)  
('therapist_demo', 'therapist@demo.com', '$2a$10$rOzJqQZQZQZQZQZQZQZQZOzJqQZQZQZQZQZQZQZQZOzJqQZQZQZQZQ', 'Dr. Rajesh', 'Kumar', 'therapist', '+91-9876543211', NOW(), NOW()),

-- Demo admin (password: demo123)
('admin_demo', 'admin@demo.com', '$2a$10$rOzJqQZQZQZQZQZQZQZQZOzJqQZQZQZQZQZQZQZQZOzJqQZQZQZQZQ', 'Dr. Meera', 'Patel', 'admin', '+91-9876543212', NOW(), NOW());

-- Create demo patient profile
INSERT INTO patients (id, user_id, date_of_birth, gender, medical_history, emergency_contact, created_at, updated_at) VALUES
('patient_profile_demo', 'patient_demo', '1975-05-15', 'female', 
 '{"conditions": ["hypertension", "diabetes"], "allergies": ["nuts"], "medications": ["metformin"]}',
 '{"name": "Raj Sharma", "phone": "+91-9876543213", "relationship": "husband"}',
 NOW(), NOW());

-- Create demo therapist profile  
INSERT INTO therapists (id, user_id, specialization, license_number, experience_years, created_at, updated_at) VALUES
('therapist_profile_demo', 'therapist_demo', 
 '["panchakarma", "abhyanga", "swedana"]', 
 'AYU-2019-001234', 8, NOW(), NOW());

-- Create demo treatment sessions
INSERT INTO treatment_sessions (id, patient_id, therapist_id, treatment_type, scheduled_datetime, duration_minutes, status, notes, created_at, updated_at) VALUES
('session_1', 'patient_profile_demo', 'therapist_profile_demo', 'abhyanga', 
 NOW() + INTERVAL '1 day', 60, 'scheduled', 
 'First session of Panchakarma treatment plan', NOW(), NOW()),

('session_2', 'patient_profile_demo', 'therapist_profile_demo', 'swedana',
 NOW() + INTERVAL '2 days', 45, 'scheduled',
 'Steam therapy following oil massage', NOW(), NOW());

-- Create demo symptom logs
INSERT INTO symptom_logs (id, patient_id, session_id, symptoms, severity, notes, logged_at, created_at) VALUES
('symptom_1', 'patient_profile_demo', 'session_1',
 '{"fatigue": 3, "joint_pain": 2, "sleep_quality": 4}', 'mild',
 'Feeling more relaxed after treatment', NOW() - INTERVAL '1 day', NOW() - INTERVAL '1 day'),

('symptom_2', 'patient_profile_demo', 'session_2', 
 '{"energy_level": 4, "digestion": 3, "mood": 4}', 'mild',
 'Improved energy and mood', NOW() - INTERVAL '6 hours', NOW() - INTERVAL '6 hours');
