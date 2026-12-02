const mongoose = require('mongoose');
const Student = require('../models/Student');
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });

const studentsData = [
   {
    "rollNo": "23J41A6701",
    "fullName": "Achanta Mahitha Chowdary",
    "fatherName": "ACHANTA MAHITHA CHOWDARY",
    "motherName": "ACHANTA MAHITHA CHOWDARY",
    "backlogSubjects": [
      "Mathematics"
    ],
    "cgpa": 7.7,
    "address": "Karimnagar, Telangana",
    "phoneNo": "7396595284",
    "attendancePercentage": 61,
    "totalDaysPresent": 13,
    "totalDays": 21,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6702",
    "fullName": "Adapelly Meenakshee",
    "fatherName": "ADAPELLY MEENAKSHEE",
    "motherName": "ADAPELLY MEENAKSHEE",
    "backlogSubjects": [],
    "cgpa": 7,
    "address": "Warangal, Telangana",
    "phoneNo": "9989836917",
    "attendancePercentage": 124,
    "totalDaysPresent": 31,
    "totalDays": 25,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6703",
    "fullName": "Akkapally Sai Ashish",
    "fatherName": "AKKAPALLY SAI ASHISH",
    "motherName": "AKKAPALLY SAI ASHISH",
    "backlogSubjects": [
      "Mathematics"
    ],
    "cgpa": 7.6,
    "address": "Warangal, Telangana",
    "phoneNo": "8309441175",
    "attendancePercentage": 113,
    "totalDaysPresent": 26,
    "totalDays": 23,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6704",
    "fullName": "Ayush Singh",
    "fatherName": "AYUSH SINGH",
    "motherName": "AYUSH SINGH",
    "backlogSubjects": [],
    "cgpa": 6.4,
    "address": "Nizamabad, Telangana",
    "phoneNo": "9989470495",
    "attendancePercentage": 78,
    "totalDaysPresent": 22,
    "totalDays": 28,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6705",
    "fullName": "Bandi.Srilekha",
    "fatherName": "BANDI.SRILEKHA",
    "motherName": "BANDI.SRILEKHA",
    "backlogSubjects": [],
    "cgpa": 9,
    "address": "Warangal, Telangana",
    "phoneNo": "7780279212",
    "attendancePercentage": 52,
    "totalDaysPresent": 11,
    "totalDays": 21,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6706",
    "fullName": "Begari Sai Kumar",
    "fatherName": "BEGARI SAI KUMAR",
    "motherName": "BEGARI SAI KUMAR",
    "backlogSubjects": [
      "Mathematics"
    ],
    "cgpa": 7.4,
    "address": "Nizamabad, Telangana",
    "phoneNo": "6304231773",
    "attendancePercentage": 81,
    "totalDaysPresent": 22,
    "totalDays": 27,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6707",
    "fullName": "Bejjankisankeerthanreddy",
    "fatherName": "BEJJANKISANKEERTHANREDDY",
    "motherName": "BEJJANKISANKEERTHANREDDY",
    "backlogSubjects": [
      "Mathematics"
    ],
    "cgpa": 8.9,
    "address": "Nizamabad, Telangana",
    "phoneNo": "7396756182",
    "attendancePercentage": 114,
    "totalDaysPresent": 23,
    "totalDays": 20,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6708",
    "fullName": "Besta Megha Chandan Kumar",
    "fatherName": "BESTA MEGHA CHANDAN KUMAR",
    "motherName": "BESTA MEGHA CHANDAN KUMAR",
    "backlogSubjects": [],
    "cgpa": 7.2,
    "address": "Hyderabad, Telangana",
    "phoneNo": "9182104852",
    "attendancePercentage": 104,
    "totalDaysPresent": 23,
    "totalDays": 22,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6709",
    "fullName": "Bharothu Karthik Naik",
    "fatherName": "BHAROTHU KARTHIK NAIK",
    "motherName": "BHAROTHU KARTHIK NAIK",
    "backlogSubjects": [],
    "cgpa": 6.9,
    "address": "Warangal, Telangana",
    "phoneNo": "7093849247",
    "attendancePercentage": 100,
    "totalDaysPresent": 25,
    "totalDays": 25,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6710",
    "fullName": "Bhathula Jaishavardhini",
    "fatherName": "BHATHULA JAISHAVARDHINI",
    "motherName": "BHATHULA JAISHAVARDHINI",
    "backlogSubjects": [],
    "cgpa": 8.1,
    "address": "Hyderabad, Telangana",
    "phoneNo": "6301402052",
    "attendancePercentage": 109,
    "totalDaysPresent": 23,
    "totalDays": 21,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6711",
    "fullName": "Bokkalapally Sahithya",
    "fatherName": "BOKKALAPALLY SAHITHYA",
    "motherName": "BOKKALAPALLY SAHITHYA",
    "backlogSubjects": [],
    "cgpa": 8.3,
    "address": "Karimnagar, Telangana",
    "phoneNo": "8019878367",
    "attendancePercentage": 133,
    "totalDaysPresent": 36,
    "totalDays": 27,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6712",
    "fullName": "Bonagiri Saikamal",
    "fatherName": "BONAGIRI SAIKAMAL",
    "motherName": "BONAGIRI SAIKAMAL",
    "backlogSubjects": [
      "Mathematics"
    ],
    "cgpa": 7.5,
    "address": "Karimnagar, Telangana",
    "phoneNo": "8688309077",
    "attendancePercentage": 88,
    "totalDaysPresent": 22,
    "totalDays": 25,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6713",
    "fullName": "Bongu Ashok",
    "fatherName": "BONGU ASHOK",
    "motherName": "BONGU ASHOK",
    "backlogSubjects": [],
    "cgpa": 8.8,
    "address": "Hyderabad, Telangana",
    "phoneNo": "6300052889",
    "attendancePercentage": 58,
    "totalDaysPresent": 14,
    "totalDays": 24,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6714",
    "fullName": "Buru Rohith",
    "fatherName": "BURU ROHITH",
    "motherName": "BURU ROHITH",
    "backlogSubjects": [],
    "cgpa": 7.2,
    "address": "Karimnagar, Telangana",
    "phoneNo": "8309008629",
    "attendancePercentage": 62,
    "totalDaysPresent": 17,
    "totalDays": 27,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6715",
    "fullName": "Bussa Vasanth",
    "fatherName": "BUSSA VASANTH",
    "motherName": "BUSSA VASANTH",
    "backlogSubjects": [],
    "cgpa": 6.5,
    "address": "Hyderabad, Telangana",
    "phoneNo": "8019106967",
    "attendancePercentage": 57,
    "totalDaysPresent": 12,
    "totalDays": 21,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6716",
    "fullName": "Cherukupally Mallikarjun",
    "fatherName": "CHERUKUPALLY MALLIKARJUN",
    "motherName": "CHERUKUPALLY MALLIKARJUN",
    "backlogSubjects": [],
    "cgpa": 8.7,
    "address": "Karimnagar, Telangana",
    "phoneNo": "8247068275",
    "attendancePercentage": 50,
    "totalDaysPresent": 10,
    "totalDays": 20,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6717",
    "fullName": "Chilukri Harshith Reddy",
    "fatherName": "CHILUKRI HARSHITH REDDY",
    "motherName": "CHILUKRI HARSHITH REDDY",
    "backlogSubjects": [],
    "cgpa": 7,
    "address": "Nizamabad, Telangana",
    "phoneNo": "8247057787",
    "attendancePercentage": 114,
    "totalDaysPresent": 32,
    "totalDays": 28,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6718",
    "fullName": "Chinta Madhumitha",
    "fatherName": "CHINTA MADHUMITHA",
    "motherName": "CHINTA MADHUMITHA",
    "backlogSubjects": [],
    "cgpa": 8.5,
    "address": "Karimnagar, Telangana",
    "phoneNo": "9392585006",
    "attendancePercentage": 89,
    "totalDaysPresent": 26,
    "totalDays": 29,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6719",
    "fullName": "Chinthanuri Pranay",
    "fatherName": "CHINTHANURI PRANAY",
    "motherName": "CHINTHANURI PRANAY",
    "backlogSubjects": [],
    "cgpa": 6.7,
    "address": "Warangal, Telangana",
    "phoneNo": "7207364501",
    "attendancePercentage": 63,
    "totalDaysPresent": 14,
    "totalDays": 22,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6720",
    "fullName": "Dasari Varunteja",
    "fatherName": "DASARI VARUNTEJA",
    "motherName": "DASARI VARUNTEJA",
    "backlogSubjects": [],
    "cgpa": 6.8,
    "address": "Karimnagar, Telangana",
    "phoneNo": "9381120907",
    "attendancePercentage": 73,
    "totalDaysPresent": 17,
    "totalDays": 23,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6721",
    "fullName": "Devanapalli Shreya",
    "fatherName": "DEVANAPALLI SHREYA",
    "motherName": "DEVANAPALLI SHREYA",
    "backlogSubjects": [],
    "cgpa": 8.4,
    "address": "Warangal, Telangana",
    "phoneNo": "7730087127",
    "attendancePercentage": 79,
    "totalDaysPresent": 19,
    "totalDays": 24,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6722",
    "fullName": "Devarapalle Venkatesh",
    "fatherName": "DEVARAPALLE VENKATESH",
    "motherName": "DEVARAPALLE VENKATESH",
    "backlogSubjects": [],
    "cgpa": 6.5,
    "address": "Karimnagar, Telangana",
    "phoneNo": "6305269539",
    "attendancePercentage": 91,
    "totalDaysPresent": 22,
    "totalDays": 24,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6724",
    "fullName": "Edla Uday Kiran",
    "fatherName": "EDLA UDAY KIRAN",
    "motherName": "EDLA UDAY KIRAN",
    "backlogSubjects": [
      "Mathematics"
    ],
    "cgpa": 7.1,
    "address": "Warangal, Telangana",
    "phoneNo": "9182737429",
    "attendancePercentage": 86,
    "totalDaysPresent": 19,
    "totalDays": 22,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6725",
    "fullName": "Erpa Rajitha",
    "fatherName": "ERPA RAJITHA",
    "motherName": "ERPA RAJITHA",
    "backlogSubjects": [],
    "cgpa": 7.6,
    "address": "Warangal, Telangana",
    "phoneNo": "9030114535",
    "attendancePercentage": 84,
    "totalDaysPresent": 21,
    "totalDays": 25,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6726",
    "fullName": "Etta Mahith Reddy",
    "fatherName": "ETTA MAHITH REDDY",
    "motherName": "ETTA MAHITH REDDY",
    "backlogSubjects": [],
    "cgpa": 6.3,
    "address": "Nizamabad, Telangana",
    "phoneNo": "9603437468",
    "attendancePercentage": 116,
    "totalDaysPresent": 28,
    "totalDays": 24,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6727",
    "fullName": "834171500\tGambala Ganadeep",
    "fatherName": "834171500\tGAMBALA GANADEEP",
    "motherName": "834171500\tGAMBALA GANADEEP",
    "backlogSubjects": [],
    "cgpa": 6.2,
    "address": "Warangal, Telangana",
    "phoneNo": "8341715000",
    "attendancePercentage": 100,
    "totalDaysPresent": 26,
    "totalDays": 26,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6728",
    "fullName": "Janagama Pavan Teja",
    "fatherName": "JANAGAMA PAVAN TEJA",
    "motherName": "JANAGAMA PAVAN TEJA",
    "backlogSubjects": [
      "Mathematics"
    ],
    "cgpa": 6.6,
    "address": "Nizamabad, Telangana",
    "phoneNo": "9000065096",
    "attendancePercentage": 104,
    "totalDaysPresent": 22,
    "totalDays": 21,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6729",
    "fullName": "Kalyan Vinaya",
    "fatherName": "KALYAN VINAYA",
    "motherName": "KALYAN VINAYA",
    "backlogSubjects": [],
    "cgpa": 9.3,
    "address": "Karimnagar, Telangana",
    "phoneNo": "8978681709",
    "attendancePercentage": 60,
    "totalDaysPresent": 14,
    "totalDays": 23,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6730",
    "fullName": "Kamarthi Charitha Sree",
    "fatherName": "KAMARTHI CHARITHA SREE",
    "motherName": "KAMARTHI CHARITHA SREE",
    "backlogSubjects": [
      "Mathematics"
    ],
    "cgpa": 9.3,
    "address": "Nizamabad, Telangana",
    "phoneNo": "6305990419",
    "attendancePercentage": 76,
    "totalDaysPresent": 20,
    "totalDays": 26,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6731",
    "fullName": "Kandyula Akhil",
    "fatherName": "KANDYULA AKHIL",
    "motherName": "KANDYULA AKHIL",
    "backlogSubjects": [],
    "cgpa": 9.4,
    "address": "Nizamabad, Telangana",
    "phoneNo": "9515644391",
    "attendancePercentage": 108,
    "totalDaysPresent": 27,
    "totalDays": 25,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6732",
    "fullName": "Kanneboina Geetha Madhuri",
    "fatherName": "KANNEBOINA GEETHA MADHURI",
    "motherName": "KANNEBOINA GEETHA MADHURI",
    "backlogSubjects": [],
    "cgpa": 7.4,
    "address": "Hyderabad, Telangana",
    "phoneNo": "9949840131",
    "attendancePercentage": 74,
    "totalDaysPresent": 20,
    "totalDays": 27,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6733",
    "fullName": "Kasarlla Rohith Reddy",
    "fatherName": "KASARLLA ROHITH REDDY",
    "motherName": "KASARLLA ROHITH REDDY",
    "backlogSubjects": [
      "Mathematics"
    ],
    "cgpa": 9.2,
    "address": "Karimnagar, Telangana",
    "phoneNo": "7207475174",
    "attendancePercentage": 80,
    "totalDaysPresent": 17,
    "totalDays": 21,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6734",
    "fullName": "Katula Vaishnavi",
    "fatherName": "KATULA VAISHNAVI",
    "motherName": "KATULA VAISHNAVI",
    "backlogSubjects": [],
    "cgpa": 6.1,
    "address": "Nizamabad, Telangana",
    "phoneNo": "7416842198",
    "attendancePercentage": 84,
    "totalDaysPresent": 21,
    "totalDays": 25,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6737",
    "fullName": "Kudurupaka Sai Kumar",
    "fatherName": "KUDURUPAKA SAI KUMAR",
    "motherName": "KUDURUPAKA SAI KUMAR",
    "backlogSubjects": [],
    "cgpa": 8.7,
    "address": "Hyderabad, Telangana",
    "phoneNo": "7981786174",
    "attendancePercentage": 68,
    "totalDaysPresent": 15,
    "totalDays": 22,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6738",
    "fullName": "Lokesh Avanigadda",
    "fatherName": "LOKESH AVANIGADDA",
    "motherName": "LOKESH AVANIGADDA",
    "backlogSubjects": [],
    "cgpa": 6.1,
    "address": "Warangal, Telangana",
    "phoneNo": "8019472209",
    "attendancePercentage": 117,
    "totalDaysPresent": 27,
    "totalDays": 23,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6739",
    "fullName": "Bharath Malakalapalli",
    "fatherName": "BHARATH MALAKALAPALLI",
    "motherName": "BHARATH MALAKALAPALLI",
    "backlogSubjects": [
      "Mathematics"
    ],
    "cgpa": 7.4,
    "address": "Hyderabad, Telangana",
    "phoneNo": "8074098229",
    "attendancePercentage": 139,
    "totalDaysPresent": 39,
    "totalDays": 28,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6740",
    "fullName": "Akshay Mallaram",
    "fatherName": "AKSHAY MALLARAM",
    "motherName": "AKSHAY MALLARAM",
    "backlogSubjects": [
      "Mathematics"
    ],
    "cgpa": 6.8,
    "address": "Hyderabad, Telangana",
    "phoneNo": "9705793455",
    "attendancePercentage": 72,
    "totalDaysPresent": 16,
    "totalDays": 22,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6741",
    "fullName": "Mohammad Habeebuddin",
    "fatherName": "MOHAMMAD HABEEBUDDIN",
    "motherName": "MOHAMMAD HABEEBUDDIN",
    "backlogSubjects": [
      "Mathematics"
    ],
    "cgpa": 6.6,
    "address": "Warangal, Telangana",
    "phoneNo": "8247362509",
    "attendancePercentage": 100,
    "totalDaysPresent": 28,
    "totalDays": 28,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6742",
    "fullName": "Mosala Vikasraju",
    "fatherName": "MOSALA VIKASRAJU",
    "motherName": "MOSALA VIKASRAJU",
    "backlogSubjects": [],
    "cgpa": 9,
    "address": "Nizamabad, Telangana",
    "phoneNo": "6300838337",
    "attendancePercentage": 78,
    "totalDaysPresent": 22,
    "totalDays": 28,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6743",
    "fullName": "Mukkavilli Krishna Lalitha Sri Varshini",
    "fatherName": "MUKKAVILLI KRISHNA LALITHA SRI VARSHINI",
    "motherName": "MUKKAVILLI KRISHNA LALITHA SRI VARSHINI",
    "backlogSubjects": [],
    "cgpa": 6.3,
    "address": "Hyderabad, Telangana",
    "phoneNo": "6281189750",
    "attendancePercentage": 100,
    "totalDaysPresent": 23,
    "totalDays": 23,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6744",
    "fullName": "Mula Hari Vivek Reddy",
    "fatherName": "MULA HARI VIVEK REDDY",
    "motherName": "MULA HARI VIVEK REDDY",
    "backlogSubjects": [
      "Mathematics"
    ],
    "cgpa": 9,
    "address": "Warangal, Telangana",
    "phoneNo": "6304964742",
    "attendancePercentage": 123,
    "totalDaysPresent": 32,
    "totalDays": 26,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6745",
    "fullName": "Nacharam Sneha",
    "fatherName": "NACHARAM SNEHA",
    "motherName": "NACHARAM SNEHA",
    "backlogSubjects": [],
    "cgpa": 7.8,
    "address": "Nizamabad, Telangana",
    "phoneNo": "7396248344",
    "attendancePercentage": 96,
    "totalDaysPresent": 27,
    "totalDays": 28,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6746",
    "fullName": "Nagireddygari Harinireddy",
    "fatherName": "NAGIREDDYGARI HARINIREDDY",
    "motherName": "NAGIREDDYGARI HARINIREDDY",
    "backlogSubjects": [],
    "cgpa": 6.3,
    "address": "Hyderabad, Telangana",
    "phoneNo": "9989746944",
    "attendancePercentage": 93,
    "totalDaysPresent": 27,
    "totalDays": 29,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6747",
    "fullName": "Naraboyina Ram Mohan",
    "fatherName": "Naraboyina Ram mohan",
    "motherName": "Naraboyina Ram mohan",
    "backlogSubjects": [],
    "cgpa": 7.1,
    "address": "Warangal, Telangana",
    "phoneNo": "8074142117",
    "attendancePercentage": 95,
    "totalDaysPresent": 19,
    "totalDays": 20,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6748",
    "fullName": "Nareddy Sudheeshna",
    "fatherName": "NAREDDY SUDHEESHNA",
    "motherName": "NAREDDY SUDHEESHNA",
    "backlogSubjects": [
      "Mathematics"
    ],
    "cgpa": 9,
    "address": "Nizamabad, Telangana",
    "phoneNo": "9392939422",
    "attendancePercentage": 80,
    "totalDaysPresent": 16,
    "totalDays": 20,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6749",
    "fullName": "Nongpoknganba Okram",
    "fatherName": "NONGPOKNGANBA OKRAM",
    "motherName": "NONGPOKNGANBA OKRAM",
    "backlogSubjects": [],
    "cgpa": 8.9,
    "address": "Hyderabad, Telangana",
    "phoneNo": "7005615314",
    "attendancePercentage": 72,
    "totalDaysPresent": 18,
    "totalDays": 25,
    "attendanceRecords": []
  },
  {
    "rollNo": "23J41A6750",
    "fullName": "Peddakondru Narsimha Reddy",
    "fatherName": "PEDDAKONDRU NARSIMHA REDDY",
    "motherName": "PEDDAKONDRU NARSIMHA REDDY",
    "backlogSubjects": [
      "Mathematics"
    ],
    "cgpa": 6.2,
    "address": "Warangal, Telangana",
    "phoneNo": "8897499674",
    "attendancePercentage": 117,
    "totalDaysPresent": 34,
    "totalDays": 29,
    "attendanceRecords": []
  }
];

const insertStudents = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    
    // Clear existing students and insert new data with phone numbers
    await Student.deleteMany({});
    console.log('Cleared existing students');
    
    await Student.insertMany(studentsData);
    console.log('Students inserted successfully with phone numbers');
    
    process.exit(0);
  } catch (error) {
    console.error('Error inserting students:', error);
    process.exit(1);
  }
};

insertStudents();