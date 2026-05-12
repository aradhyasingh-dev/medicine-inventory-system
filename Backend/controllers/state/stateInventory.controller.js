import * as stateInventoryService from "../../services/stateInventory.service.js";

export const getStateInventory = async (req, res) => {
  try {
    const stateId = req.user.stateId;

    const data = await stateInventoryService.getInventory(stateId);

    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
