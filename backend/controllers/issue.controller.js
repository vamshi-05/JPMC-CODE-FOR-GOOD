const IssueModel = require('../models/issue.model');
const { attendanceValidator } = require('../utils/attendanceValidator');

// Create Issue Controller with Multiple File Upload
const createIssue = async (req, res) => {
  try {
    console.log("Request body:", req.body);
    const { title, description, location,tags, eventId } = req.body;
    console.log("Location received:", location);
    const files = req.files?.map(file => ({
      blob: file.buffer, // store buffer (BLOB)
      mimetype: file.mimetype,
      originalname: file.originalname
    })) || [];
   
    console.log("Files received:", files);

    const newIssue = new IssueModel({
      title,
      description,
      reportedId : req.user.id,
      images : files, // array of file paths
      location,
      reportedBy: req.user.id,
      eventId,
      tags,
      createdBy: req.user.id,
    });

    // if(!attendanceValidator(location.latitude, location.longitude)) {
    //   return res.status(400).json({ message: 'Invalid location for image please upload on path' });
    // }

    await newIssue.save();
    res.status(201).json({ message: 'Issue created successfully', issue: newIssue });
  } catch (error) {
    console.error("Error creating issue:", error);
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