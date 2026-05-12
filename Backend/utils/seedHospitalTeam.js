import bcrypt from "bcryptjs";
import HospitalTeam from "../models/hospitalTeam.model.js";
import Hospital from "../models/Hospital.js";
import { ROLE_PERMISSIONS } from "../constants/rolePermissions.js";

async function seedHospitalTeam() {
  try {
    await HospitalTeam.deleteMany();

    const hospitals = await Hospital.find().limit(3);

    if (hospitals.length === 0) {
      console.log("❌ No hospitals found. Run hospital seed first.");
      return;
    }

    const roles = [
      "HOSPITAL_ADMIN",
      "MEDICAL_SUPERINTENDENT",
      "STORE_MANAGER",
      "PHARMACIST",
      "AUDITOR",
    ];

    let teamMembers = [];

    for (let i = 0; i < hospitals.length; i++) {
      const hospital = hospitals[i];

      for (let j = 0; j < 3; j++) {
        const role = roles[j];
        const email = `${role.toLowerCase()}-hospital${i + 1}-${j + 1}@test.com`;

        // ✅ Hash the password
        const hashedPassword = await bcrypt.hash("123456", 10);

        const member = await HospitalTeam.create({
          firstName: role.replace(/_/g, " "),
          lastName: `Hospital ${i + 1}`,
          email,
          phoneNumber: `987654${i}${j}00`,
          password: hashedPassword, // ✅ Store hashed password
          role,
          permissions: ROLE_PERMISSIONS[role] || [],
          hospitalId: hospital._id,
        });

        teamMembers.push(member);
      }
    }

    console.log(`✅ Hospital Team Seeded: ${teamMembers.length} members`);
  } catch (err) {
    console.error("❌ Seed error:", err.message);
  }
}

export default seedHospitalTeam;
