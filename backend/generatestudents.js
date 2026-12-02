const rawData = `ROLL	SECTION	MOBILENUMBER	ALTERNATEMOBILENUMBER	FULLNAMEWITHINTIAL(ASPERSSCCERTIFICATE)`;

const lines = rawData.split("\n");

const students = [];

lines.forEach(line => {
  const parts = line.trim().split(/\s+/);

  // Basic validation
  if (parts.length < 2) return;

  const rollNo = parts[0];

  // Extract phone (first 10-digit number)
  const phoneMatch = line.match(/\d{10}/);
  const phoneNo = phoneMatch ? phoneMatch[0] : "9000000000";

  // Extract name (last part of line)
  const nameParts = line.replace(rollNo, "").trim().split(/\d{10}/);
  let fullName = nameParts[nameParts.length - 1].trim();

  if (!fullName) return;

  // Generate attendance
  const totalDays = Math.floor(Math.random() * 10) + 20; // 20–30
  const present = Math.floor(Math.random() * (totalDays - 5)) + (totalDays - 10);
  const percentage = Math.floor((present / totalDays) * 100);

  students.push({
    rollNo,
    fullName: fullName.toLowerCase().replace(/\b\w/g, c => c.toUpperCase()),
    fatherName: fullName,
    motherName: fullName,
    backlogSubjects: Math.random() > 0.7 ? ["Mathematics"] : [],
    cgpa: +(Math.random() * (9.5 - 6) + 6).toFixed(1),
    address: ["Hyderabad", "Warangal", "Karimnagar", "Nizamabad"][Math.floor(Math.random()*4)] + ", Telangana",
    phoneNo,
    attendancePercentage: percentage,
    totalDaysPresent: present,
    totalDays,
    attendanceRecords: []
  });
});

console.log(JSON.stringify(students, null, 2));