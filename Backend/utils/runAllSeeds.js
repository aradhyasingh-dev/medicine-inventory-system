import connectDB from "../config/db.js";

// import all seed functions
import seedState from "./seedState.js";
import seedDistrict from "./seedDistrict.js";
import seedHospital from "./seedHospital.js";
import seedUser from "./seedUser.js";
import seedMedicine from "./seedMedicine.js";
import seedBatch from "./seedBatch.js";
import seedStockTransaction from "./seedStockTransaction.js";
import seedTransferRequest from "./seedTransferRequest.js";
import seedAuditLog from "./seedAuditLog.js";
import seedHospitalTeam from "./seedHospitalTeam.js";

const runSeeds = async () => {
  try {
    await connectDB();

    console.log("🌱 Seeding started...");

    // 🔥 Follow hierarchy
    await seedState();
    await seedDistrict();
    await seedHospital();
    await seedUser();
    await seedHospitalTeam();

    await seedMedicine();
    await seedBatch();
    await seedStockTransaction();
    await seedTransferRequest();

    await seedAuditLog();

    console.log("✅ All seeds completed!");
    process.exit(0);
  } catch (err) {
    console.error("❌ Seeding error:", err);
    process.exit(1);
  }
};

runSeeds();
