import mongoose from 'mongoose';

const customProblemSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  difficulty: {
    type: String,
    enum: ['Easy', 'Medium', 'Hard'],
    default: 'Easy',
  },
  category: {
    type: String,
    required: true,
    default: 'Arrays & Hashing',
  },
  description: {
    type: String,
    required: true,
  },
  constraints: [
    {
      type: String,
    },
  ],
  tags: [
    {
      type: String,
    },
  ],
  starterCodes: {
    java: { type: String, default: '' },
    python: { type: String, default: '' },
    cpp: { type: String, default: '' },
    javascript: { type: String, default: '' },
    c: { type: String, default: '' },
  },
  testCases: [
    {
      id: { type: Number },
      input: { type: mongoose.Schema.Types.Mixed },
      expectedOutput: { type: String, required: true },
    },
  ],
  solutionHint: {
    type: String,
    default: '',
  },
  creatorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  creatorName: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const CustomProblem = mongoose.model('CustomProblem', customProblemSchema);
export default CustomProblem;
