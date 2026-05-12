import * as reportService from "../../services/report.service.js";

export const getStockReport = async (req, res) => {
  try {
   
    const data = await reportService.getStockReport(req.query, req.user);
 
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getExpiryReport = async (req, res) => {
  try {
  
    const data = await reportService.getExpiryReport(req.query, req.user);

    res.json({ success: true, data });
  } catch (err) {

    res.status(500).json({ message: err.message });
  }
};

export const getTransferReport = async (req, res) => {
  try {
 
    const data = await reportService.getTransferReport(req.query, req.user);

    res.json({ success: true, data });
  } catch (err) {

    res.status(500).json({ message: err.message });
  }
};

export const getShortageReport = async (req, res) => {
  try {
   
    const data = await reportService.getShortageReport(req.query, req.user);

    res.json({ success: true, data });
  } catch (err) {

    res.status(500).json({ message: err.message });
  }
};
