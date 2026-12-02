const mongoose = require('mongoose');
const Faculty = require('../models/Faculty');
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });

const facultyData = [
  {
    facultyId: "FAC001",
    fullName: "Dr. Shivaprasad Satla",
    department: "Data Science",
    subjects: ["Data Structures", "Algorithms", "Programming"],
    education: "PhD in Computer Science",
    leaves: [],
    totalLeaves: 0
  },
  {
    facultyId: "FAC002",
    fullName: "Dr Ramu Vankudoth",
    department: "Data Science",
    subjects: ["Data Structures", "Algorithms", "Programming"],
    education: "PhD in Computer Science",
    leaves: [],
    totalLeaves: 0
  },
  {
    facultyId: "FAC003",
    fullName: "Dr. B. Hari Krishna",
    department: "Data Science",
    subjects: ["Data Structures", "Algorithms", "Programming"],
    education: "PhD in Computer Science",
    leaves: [],
    totalLeaves: 0
  },
  {
    facultyId: "FAC004",
    fullName: "Dr. K. Pranathi",
    department: "Data Science",
    subjects: ["Data Structures", "Algorithms", "Programming"],
    education: "PhD in Computer Science",
    leaves: [],
    totalLeaves: 0
  },
  {
    facultyId: "FAC005",
    fullName: "CHV Surya Narayana",
    department: "Data Science",
    subjects: ["Data Structures", "Algorithms", "Programming"],
    education: "PhD in Computer Science",
    leaves: [],
    totalLeaves: 0
  },
  {
    facultyId: "FAC006",
    fullName: "Y. Greeshma",
    department: "Data Science",
    subjects: ["Data Structures", "Algorithms", "Programming"],
    education: "PhD in Computer Science",
    leaves: [],
    totalLeaves: 0
  },
  {
    facultyId: "FAC007",
    fullName: "J. Niveditha",
    department: "Data Science",
    subjects: ["Data Structures", "Algorithms", "Programming"],
    education: "PhD in Computer Science",
    leaves: [],
    totalLeaves: 0
  },
  {
    facultyId: "FAC008",
    fullName: "D Rabiya Begum",
    department: "Data Science",
    subjects: ["Data Structures", "Algorithms", "Programming"],
    education: "PhD in Computer Science",
    leaves: [],
    totalLeaves: 0
  },
  {
    facultyId: "FAC009",
    fullName: "Y Amrutha",
    department: "Data Science",
    subjects: ["Data Structures", "Algorithms", "Programming"],
    education: "PhD in Computer Science",
    leaves: [],
    totalLeaves: 0
  },
  {
    facultyId: "FAC010",
    fullName: "B. Siva Sankar",
    department: "Data Science",
    subjects: ["Data Structures", "Algorithms", "Programming"],
    education: "PhD in Computer Science",
    leaves: [],
    totalLeaves: 0
  },
  {
    facultyId: "FAC011",
    fullName: "G. Rameshbabu",
    department: "Data Science",
    subjects: ["Data Structures", "Algorithms", "Programming"],
    education: "PhD in Computer Science",
    leaves: [],
    totalLeaves: 0
  },
  {
    facultyId: "FAC012",
    fullName: "D Sravanthi",
    department: "Data Science",
    subjects: ["Data Structures", "Algorithms", "Programming"],
    education: "PhD in Computer Science",
    leaves: [],
    totalLeaves: 0
  },
  {
    facultyId: "FAC013",
    fullName: "R. Mounika",
    department: "Data Science",
    subjects: ["Data Structures", "Algorithms", "Programming"],
    education: "PhD in Computer Science",
    leaves: [],
    totalLeaves: 0
  },
  {
    facultyId: "FAC014",
    fullName: "Ajitha T",
    department: "Data Science",
    subjects: ["Data Structures", "Algorithms", "Programming"],
    education: "PhD in Computer Science",
    leaves: [],
    totalLeaves: 0
  },
  {
    facultyId: "FAC015",
    fullName: "A. Soumya Rani",
    department: "Data Science",
    subjects: ["Data Structures", "Algorithms", "Programming"],
    education: "PhD in Computer Science",
    leaves: [],
    totalLeaves: 0
  },
  {
    facultyId: "FAC016",
    fullName: "G Naresh",
    department: "Data Science",
    subjects: ["Data Structures", "Algorithms", "Programming"],
    education: "PhD in Computer Science",
    leaves: [],
    totalLeaves: 0
  },
  {
    facultyId: "FAC017",
    fullName: "Ch. Lavanya",
    department: "Data Science",
    subjects: ["Data Structures", "Algorithms", "Programming"],
    education: "PhD in Computer Science",
    leaves: [],
    totalLeaves: 0
  },
  {
    facultyId: "FAC018",
    fullName: "T. Lavanya",
    department: "Data Science",
    subjects: ["Data Structures", "Algorithms", "Programming"],
    education: "PhD in Computer Science",
    leaves: [],
    totalLeaves: 0
  },
  {
    facultyId: "FAC019",
    fullName: "R M Priyanka",
    department: "Data Science",
    subjects: ["Data Structures", "Algorithms", "Programming"],
    education: "PhD in Computer Science",
    leaves: [],
    totalLeaves: 0
  },
  {
    facultyId: "FAC020",
    fullName: "V. Soundarya",
    department: "Data Science",
    subjects: ["Data Structures", "Algorithms", "Programming"],
    education: "PhD in Computer Science",
    leaves: [],
    totalLeaves: 0
  },
  {
    facultyId: "FAC021",
    fullName: "Srikanth Kama",
    department: "Data Science",
    subjects: ["Data Structures", "Algorithms", "Programming"],
    education: "PhD in Computer Science",
    leaves: [],
    totalLeaves: 0
  },
  {
    facultyId: "FAC022",
    fullName: "A Mounika",
    department: "Data Science",
    subjects: ["Data Structures", "Algorithms", "Programming"],
    education: "PhD in Computer Science",
    leaves: [],
    totalLeaves: 0
  },
  {
    facultyId: "FAC023",
    fullName: "P. Navya",
    department: "Data Science",
    subjects: ["Data Structures", "Algorithms", "Programming"],
    education: "PhD in Computer Science",
    leaves: [],
    totalLeaves: 0
  },
  {
    facultyId: "FAC024",
    fullName: "G. Srikanth",
    department: "Data Science",
    subjects: ["Data Structures", "Algorithms", "Programming"],
    education: "PhD in Computer Science",
    leaves: [],
    totalLeaves: 0
  },
  {
    facultyId: "FAC025",
    fullName: "M. Srilatha",
    department: "Data Science",
    subjects: ["Data Structures", "Algorithms", "Programming"],
    education: "PhD in Computer Science",
    leaves: [],
    totalLeaves: 0
  },
  {
    facultyId: "FAC026",
    fullName: "N. Kavyasree",
    department: "Data Science",
    subjects: ["Data Structures", "Algorithms", "Programming"],
    education: "PhD in Computer Science",
    leaves: [],
    totalLeaves: 0
  },
  {
    facultyId: "FAC027",
    fullName: "R. Annapurna",
    department: "Data Science",
    subjects: ["Data Structures", "Algorithms", "Programming"],
    education: "PhD in Computer Science",
    leaves: [],
    totalLeaves: 0
  },
  {
    facultyId: "FAC028",
    fullName: "N Papa Rao",
    department: "Data Science",
    subjects: ["Data Structures", "Algorithms", "Programming"],
    education: "PhD in Computer Science",
    leaves: [],
    totalLeaves: 0
  },
  {
    facultyId: "FAC029",
    fullName: "M. Jeswanth Kumar",
    department: "Data Science",
    subjects: ["Data Structures", "Algorithms", "Programming"],
    education: "PhD in Computer Science",
    leaves: [],
    totalLeaves: 0
  },
  {
    facultyId: "FAC030",
    fullName: "R. Sanghavi",
    department: "Data Science",
    subjects: ["Data Structures", "Algorithms", "Programming"],
    education: "PhD in Computer Science",
    leaves: [],
    totalLeaves: 0
  },
  {
    facultyId: "FAC031",
    fullName: "M Maheshnath",
    department: "Data Science",
    subjects: ["Data Structures", "Algorithms", "Programming"],
    education: "PhD in Computer Science",
    leaves: [],
    totalLeaves: 0
  },
  {
    facultyId: "FAC032",
    fullName: "K. Venkataramana",
    department: "Data Science",
    subjects: ["Data Structures", "Algorithms", "Programming"],
    education: "PhD in Computer Science",
    leaves: [],
    totalLeaves: 0
  },
  {
    facultyId: "FAC033",
    fullName: "K. Uma Devi",
    department: "Data Science",
    subjects: ["Data Structures", "Algorithms", "Programming"],
    education: "PhD in Computer Science",
    leaves: [],
    totalLeaves: 0
  },
  {
    facultyId: "FAC034",
    fullName: "T. Ramu",
    department: "Data Science",
    subjects: ["Data Structures", "Algorithms", "Programming"],
    education: "PhD in Computer Science",
    leaves: [],
    totalLeaves: 0
  },
  {
    facultyId: "FAC035",
    fullName: "Ch. Dileep",
    department: "Data Science",
    subjects: ["Data Structures", "Algorithms", "Programming"],
    education: "PhD in Computer Science",
    leaves: [],
    totalLeaves: 0
  },
  {
    facultyId: "FAC036",
    fullName: "U. Shireesha",
    department: "Data Science",
    subjects: ["Data Structures", "Algorithms", "Programming"],
    education: "PhD in Computer Science",
    leaves: [],
    totalLeaves: 0
  }
];

const insertFaculty = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    
    for (const faculty of facultyData) {
      await Faculty.findOneAndUpdate(
        { facultyId: faculty.facultyId },
        faculty,
        { upsert: true, new: true }
      );
    }
    console.log('Faculty inserted/updated successfully');
    
    process.exit(0);
  } catch (error) {
    console.error('Error inserting faculty:', error);
    process.exit(1);
  }
};

insertFaculty();