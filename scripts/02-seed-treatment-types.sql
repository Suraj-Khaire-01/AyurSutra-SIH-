-- Seed data for common Panchakarma treatment types

INSERT INTO treatment_types (name, description, duration_minutes, preparation_requirements, post_treatment_instructions, safety_rules, sequence_order) VALUES
('Abhyanga', 'Full body oil massage with warm herbal oils', 60, 'Light meal 2 hours before, avoid heavy foods', 'Rest for 30 minutes, avoid cold water, light warm shower after 2 hours', '{"contraindications": ["fever", "acute_illness", "pregnancy_first_trimester"], "min_gap_hours": 24}', 1),

('Shirodhara', 'Continuous pouring of warm oil on forehead', 45, 'Empty stomach, no heavy meals 3 hours prior', 'Complete rest for 1 hour, avoid exposure to wind/AC, no head wash for 24 hours', '{"contraindications": ["head_injury", "severe_hypertension", "pregnancy"], "min_gap_hours": 48}', 2),

('Swedana', 'Herbal steam therapy for detoxification', 30, 'Light breakfast, adequate hydration', 'Cool down gradually, drink warm water, avoid cold drinks/food for 2 hours', '{"contraindications": ["heart_disease", "high_bp", "pregnancy"], "max_sessions_per_week": 3}', 3),

('Virechana', 'Therapeutic purgation for Pitta disorders', 180, 'Preparatory treatments for 3-7 days, specific diet restrictions', 'Complete bed rest, specific diet plan, avoid physical exertion for 3 days', '{"contraindications": ["weakness", "old_age_above_70", "pregnancy"], "requires_supervision": true}', 4),

('Basti', 'Medicated enema therapy for Vata disorders', 90, 'Light meal 3 hours before, specific preparatory treatments', 'Rest for 2 hours, avoid suppressing natural urges, follow prescribed diet', '{"contraindications": ["rectal_bleeding", "severe_diarrhea", "pregnancy"], "requires_supervision": true}', 5),

('Nasya', 'Nasal administration of medicated oils', 20, 'Empty stomach, avoid cold foods', 'Avoid cold air, no head bath for 24 hours, gargle with warm water', '{"contraindications": ["nasal_polyps", "sinusitis_acute", "pregnancy"], "min_gap_hours": 24}', 6),

('Akshi Tarpana', 'Eye treatment with medicated ghee', 30, 'No eye makeup, avoid strain to eyes', 'Complete eye rest for 2 hours, avoid bright lights, no reading/screen time', '{"contraindications": ["eye_infection", "recent_eye_surgery"], "requires_supervision": true}', 7),

('Karna Purana', 'Ear treatment with warm medicated oils', 15, 'Clean ears, no ear infection', 'Keep head tilted, avoid water in ears for 24 hours', '{"contraindications": ["ear_infection", "perforated_eardrum"], "min_gap_hours": 48}', 8);
