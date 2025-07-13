const IssueModel = require('../models/issue.model');
const UserModel = require('../models/user.model');
const { attendanceValidator } = require('../utils/attendanceValidator');

// Create Issue Controller with Multiple File Upload
const createIssue = async (req, res) => {
  try {

    const { title, description, location,tags, eventId } = req.body;

    const files = req.files?.map(file => ({
      blob: file.buffer, // store buffer (BLOB)
      mimetype: file.mimetype,
      originalname: file.originalname
    })) || [];
   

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

   
    const loc1 = JSON.parse(req.body.location);
    const latitude = parseFloat(loc1.latitude);
    const longitude = parseFloat(loc1.longitude);


    if(!attendanceValidator(latitude,longitude)) {
      return res.status(400).json({ message: 'Invalid location for image please upload on path' });
    }

  
    const user = await UserModel.findById(req.user.id);
    user.attendedEvents.push(eventId);
    await newIssue.save();
    await user.save();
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