import * as stateDashboardService from "../../services/stateDashboard.service.js";

export const getStateDashboard = async (req, res) => {
  try {
    const data = await stateDashboardService.getDashboard(req.user.stateId);

    res.json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
