const User = require("../models/User");
const Job = require("../models/Job");
const Application = require("../models/Application");

const OPERATIONAL_LOCATIONS = [
  "Belgaum (Belagavi)",
  "Khanapur",
  "Chikodi",
  "Nandgad",
  "Londa",
  "Nagargali",
  "Dandeli",
];

// ===============================
// Admin Dashboard Stats
// ===============================
const getAdminStats = async (req, res) => {
  try {
    const [workers, employers, jobs, applications] = await Promise.all([
      User.countDocuments({ role: "worker" }),
      User.countDocuments({ role: "employer" }),
      Job.countDocuments(),
      Application.countDocuments(),
    ]);

    // Breakdown across 7 operational locations
    const locationStats = await Promise.all(
      OPERATIONAL_LOCATIONS.map(async (loc) => {
        let pattern = loc.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&");
        if (loc.toLowerCase().includes("belgaum") || loc.toLowerCase().includes("belagavi")) {
          pattern = "(?:Belgaum|Belagavi)";
        }
        const reg = new RegExp(`(^|\\b)${pattern}(\\b|$)`, "i");
        const [locWorkers, locJobs] = await Promise.all([
          User.countDocuments({ role: "worker", city: reg }),
          Job.countDocuments({ city: reg }),
        ]);
        return {
          location: loc,
          workers: locWorkers,
          jobs: locJobs,
        };
      })
    );

    res.status(200).json({
      workers,
      employers,
      jobs,
      applications,
      locationStats,
      assistanceContacts: [
        { label: "Line 1", phone: "9113045744" },
        { label: "Line 2", phone: "9008490558" },
      ],
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

module.exports = {
  getAdminStats,
};
