const Contact = require("../model/Contact");

const submitContactForm = async (req, res) => {
  try {
    const { name, email, phone, company, service, message } = req.body;

    // basic validation
    if (!name || !email || !service || !message) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields",
      });
    }

    const newContact = await Contact.create({
      name,
      email,
      phone,
      company,
      service,
      message,
    });

    res.status(201).json({
      success: true,
      message: "Message sent successfully",
      data: newContact,
    });
  } catch (error) {
    console.error('Contact form error:', error);
    res.status(500).json({
      success: false,
      message: "Server error: " + error.message,
    });
  }
};

module.exports = {
  submitContactForm,
};
