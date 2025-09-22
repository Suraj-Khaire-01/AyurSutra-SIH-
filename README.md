# AyurSutra - Panchakarma Healthcare Management System

A comprehensive healthcare management system specifically designed for Panchakarma (Ayurvedic) therapy clinics. AyurSutra provides intelligent scheduling, safety monitoring, and patient management tailored to the unique requirements of multi-step Ayurvedic treatments.

## 🌟 Key Features

### Smart Scheduling System
- **AI-Optimized Appointments**: Automatically sequences multi-step Panchakarma treatments
- **Safety Rule Enforcement**: Prevents unsafe therapy overlaps and violations
- **Compliance Checking**: Validates patient preparation requirements before treatments

### Safety Monitoring
- **Real-time Alerts**: Immediate notifications for safety violations and compliance issues
- **Symptom Tracking**: Automated monitoring of patient-reported symptoms
- **Risk Assessment**: AI-powered analysis of patient safety indicators

### Role-Based Access Control
- **Patient Portal**: Treatment tracking, symptom logging, appointment management
- **Therapist Dashboard**: Session management, patient monitoring, safety alerts
- **Admin Interface**: Clinic oversight, user management, analytics, system configuration

### Elder-Friendly Design
- **Large Fonts**: Optimized typography for elderly patients
- **Simple Navigation**: Intuitive interface design
- **High Contrast**: Accessible color schemes for better visibility

## 🏗️ Technical Architecture

- **Frontend**: Next.js 14 with React Server Components
- **Backend**: Next.js API Routes with Express-style handlers
- **Database**: PostgreSQL with comprehensive schema for healthcare data
- **Authentication**: JWT-based role-based access control
- **Styling**: Tailwind CSS with custom healthcare-focused design system

## 🚀 Getting Started

### Prerequisites
- Node.js 22+ (Latest LTS recommended)
- PostgreSQL database
- npm or yarn package manager

### Installation

1. **Clone the repository**
   \`\`\`bash
   git clone <repository-url>
   cd ayursutra-healthcare
   \`\`\`

2. **Use the correct Node.js version**
   \`\`\`bash
   # If using nvm (Node Version Manager)
   nvm use
   # This will automatically use Node.js 22 as specified in .nvmrc
   \`\`\`

3. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

4. **Set up the database**
   \`\`\`bash
   # Run the database schema creation script
   npm run db:setup
   
   # Seed with initial treatment types
   npm run db:seed
   \`\`\`

5. **Configure environment variables**
   Create a `.env.local` file with:
   \`\`\`env
   DATABASE_URL=postgresql://username:password@localhost:5432/ayursutra
   JWT_SECRET=your-jwt-secret-key
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   \`\`\`

6. **Start the development server**
   \`\`\`bash
   npm run dev
   \`\`\`

7. **Access the application**
   Open [http://localhost:3000](http://localhost:3000) in your browser

## 👥 User Roles & Demo Accounts

### Patient Account
- **Email**: patient@demo.com
- **Password**: demo123
- **Access**: Treatment tracking, symptom logging, appointment viewing

### Therapist Account
- **Email**: therapist@demo.com  
- **Password**: demo123
- **Access**: Patient management, session notes, safety monitoring

### Admin Account
- **Email**: admin@demo.com
- **Password**: demo123
- **Access**: Full system access, user management, analytics, scheduling

## 📊 Core Modules

### 1. Patient Management
- Comprehensive patient profiles with medical history
- Treatment plan tracking and progress monitoring
- Symptom logging with severity assessment
- Appointment scheduling and reminders

### 2. Treatment Scheduling
- Intelligent sequencing of Panchakarma therapies
- Automatic conflict detection and resolution
- Therapist availability management
- Resource allocation optimization

### 3. Safety Monitoring
- Real-time compliance checking
- Automated alert system for safety violations
- Risk assessment algorithms
- Emergency notification protocols

### 4. Analytics & Reporting
- Treatment effectiveness metrics
- Patient adherence statistics
- Clinic efficiency analytics
- Safety incident reporting

## 🔒 Security Features

- **Role-based Access Control**: Granular permissions for different user types
- **Data Encryption**: Secure handling of sensitive medical information
- **Audit Logging**: Comprehensive tracking of system activities
- **HIPAA Compliance**: Healthcare data protection standards

## 🎯 Panchakarma-Specific Features

### Treatment Types Supported
- **Abhyanga**: Full-body oil massage therapy
- **Swedana**: Herbal steam therapy
- **Virechana**: Therapeutic purgation
- **Basti**: Medicated enema therapy
- **Nasya**: Nasal administration of medicines

### Safety Rules Implemented
- Minimum gap requirements between treatments
- Fasting and preparation compliance checking
- Contraindication detection
- Sequential treatment validation

## 📱 Mobile Responsiveness

AyurSutra is fully responsive and optimized for:
- Desktop computers (clinic administration)
- Tablets (therapist use during treatments)
- Mobile phones (patient access and symptom logging)

## 🔧 Development

### Project Structure
\`\`\`
├── app/                    # Next.js app directory
│   ├── admin/             # Admin dashboard pages
│   ├── patient/           # Patient portal pages
│   ├── therapist/         # Therapist dashboard pages
│   ├── api/               # API routes
│   └── safety/            # Safety monitoring pages
├── components/            # Reusable React components
│   ├── auth/              # Authentication components
│   ├── layout/            # Layout components
│   ├── scheduling/        # Scheduling components
│   └── safety/            # Safety monitoring components
├── lib/                   # Utility libraries
│   ├── auth-context.tsx   # Authentication context
│   ├── scheduling-engine.ts # Smart scheduling logic
│   └── safety-monitor.ts  # Safety monitoring system
└── scripts/               # Database scripts
\`\`\`

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run db:setup` - Initialize database schema
- `npm run db:seed` - Seed initial data

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the GitHub repository
- Contact the development team
- Check the documentation wiki

## 🔮 Future Enhancements

- **Telemedicine Integration**: Video consultations with practitioners
- **IoT Device Support**: Integration with health monitoring devices
- **Multi-language Support**: Local language interfaces
- **Advanced Analytics**: Machine learning for treatment optimization
- **Mobile App**: Native iOS and Android applications

---

**AyurSutra** - Bridging ancient Ayurvedic wisdom with modern healthcare technology.
