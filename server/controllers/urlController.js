import { nanoid } from 'nanoid';
import mongoose from 'mongoose';
import Url from '../models/Url.js';

const isValidUrl = (urlString) => {
  try {
    const url = new URL(urlString);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
};

export const createShortUrl = async (req, res, next) => {
  try {
    const { originalUrl, expiresInDays } = req.body;

    if (!originalUrl) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a URL to shorten',
      });
    }

    if (!isValidUrl(originalUrl)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid HTTP or HTTPS URL (e.g., https://google.com)',
      });
    }

    const shortCode = nanoid(6);

    let expiresAt = undefined;
    if (expiresInDays && !isNaN(expiresInDays)) {
      expiresAt = new Date();
      expiresAt.setDate(expiresAt.getDate() + parseInt(expiresInDays));
    }

    const newUrl = await Url.create({
      originalUrl,
      shortCode,
      owner: req.user._id,
      expiresAt,
    });

    res.status(201).json({
      success: true,
      message: 'URL shortened successfully!',
      url: newUrl,
    });
  } catch (err) {
    next(err);
  }
};

export const getMyUrls = async (req, res, next) => {
  try {
    const urls = await Url.find({ owner: req.user._id }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: urls.length,
      urls,
    });
  } catch (err) {
    next(err);
  }
};

export const deleteUrl = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid URL identifier format',
      });
    }

    const url = await Url.findById(id);

    if (!url) {
      return res.status(404).json({
        success: false,
        message: 'Short link not found',
      });
    }

    // prevent users from deleting links they don't own
    if (url.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Forbidden: You are not authorized to delete this link',
      });
    }

    await url.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Short link deleted successfully',
      id,
    });
  } catch (err) {
    next(err);
  }
};

export const redirectUrl = async (req, res, next) => {
  try {
    const { shortCode } = req.params;
    const url = await Url.findOne({ shortCode });

    if (!url) {
      return res.status(404).json({
        success: false,
        message: 'Short link not found or has been deleted',
      });
    }

    if (url.expiresAt && new Date() > url.expiresAt) {
      // proactively delete to clean up immediately instead of waiting for MongoDB TTL thread
      await url.deleteOne();
      return res.status(404).json({
        success: false,
        message: 'This short link has expired',
      });
    }

    res.redirect(url.originalUrl);
  } catch (err) {
    next(err);
  }
};
