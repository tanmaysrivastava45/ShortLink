import mongoose from 'mongoose';

const urlSchema = new mongoose.Schema(
  {
    originalUrl: {
      type: String,
      required: [true, 'Please provide a destination URL'],
      trim: true,
    },
    shortCode: {
      type: String,
      required: true,
      unique: true,
      // index for fast redirect lookups
      index: true,
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    expiresAt: {
      type: Date,
      // TTL index: MongoDB will automatically delete the document when this time is reached
      expires: 0,
    },
  },
  {
    timestamps: true,
  }
);

const Url = mongoose.model('Url', urlSchema);

export default Url;
