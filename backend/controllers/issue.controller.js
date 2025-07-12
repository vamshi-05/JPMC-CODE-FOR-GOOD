const IssueModel = require('../models/issue.model');
const { attendanceValidator } = require('../utils/attendanceValidator');

// Create Issue Controller with Multiple File Upload
const createIssue = async (req, res) => {
  try {
    const { title, description, reportedId, location,tags, eventId } = req.body;

    const files = req.files ? req.files.map(file => file.path) : [];

    const newIssue = new IssueModel({
      title,
      description,
      reportedId,
      files, // array of file paths
      location,
      reportedBy: req.user.id,
      eventId,
      tags,
      createdBy: req.user.id,
    });

    if(!attendanceValidator(location.latitude, location.longitude)) {
      return res.status(400).json({ message: 'Invalid location for image please upload on path' });
    }

    await newIssue.save();
    res.status(201).json({ message: 'Issue created successfully', issue: newIssue });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

const getIssues= async (req, res) => {
  try {
    const id = req.user.id;
    const issues = await IssueModel.find({reportedBy : id}).populate('reportedBy', 'name email');

    res.status(200).json(issues);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};



module.exports = {
  createIssue,
  getIssues
};