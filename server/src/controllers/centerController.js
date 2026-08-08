const Center = require('../models/Center');

// get all center
exports.getAllCenters = async (req, res) => {
  try {
    const { city, type, limit = 50, page = 1 } = req.query;

    const filter = { isActive: true };
    if (city) filter.city = { $regex: city, $options: 'i' };
    if (type && type !== 'all') filter.type = type;

    const [centers, total] = await Promise.all([
      Center.find(filter)
        .limit(parseInt(limit))
        .skip((parseInt(page) - 1) * parseInt(limit))
        .sort({ rating: -1 }),
      Center.countDocuments(filter)
    ]);

    res.status(200).json({
      success: true,
      data: {
        centers,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / parseInt(limit))
        }
      }
    });
  } catch (error) {
    console.error('Get centers error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching centers',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

exports.getNearbyCenters = async (req, res) => {
  try {
    const { lat, lng, maxDistance = 5000, type } = req.query;

    if (!lat || !lng) {
      return res.status(400).json({
        success: false,
        message: 'Latitude and longitude are required'
      });
    }

    const centers = await Center.findNearby(
      parseFloat(lat),
      parseFloat(lng),
      parseInt(maxDistance),
      type
    );

    res.status(200).json({
      success: true,
      count: centers.length,
      data: centers
    });
  } catch (error) {
    console.error('Get nearby centers error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching nearby centers',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

exports.getCenterById = async (req, res) => {
  try {
    const center = await Center.findById(req.params.id);
    if (!center) {
      return res.status(404).json({
        success: false,
        message: 'Center not found'
      });
    }

    res.status(200).json({
      success: true,
      data: center
    });
  } catch (error) {
    console.error('Get center error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching center',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};


exports.createCenter = async (req, res) => {
  try {
    const center = await Center.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Center created successfully',
      data: center
    });
  } catch (error) {
    console.error('Create center error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating center',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// update center admin only
exports.updateCenter = async (req, res) => {
  try {
    const center = await Center.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!center) {
      return res.status(404).json({
        success: false,
        message: 'Center not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Center updated successfully',
      data: center
    });
  } catch (error) {
    console.error('Update center error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating center',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

//delete center admin only
exports.deleteCenter = async (req, res) => {
  try {
    const center = await Center.findByIdAndDelete(req.params.id);
    if (!center) {
      return res.status(404).json({
        success: false,
        message: 'Center not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Center deleted successfully'
    });
  } catch (error) {
    console.error('Delete center error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting center',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};