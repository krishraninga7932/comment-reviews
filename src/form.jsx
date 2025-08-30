import { useState } from 'react';

export default function RegistrationForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    comment: ''
  });

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    const phoneRegex = /^[+]?[\d\s\-\(\)]{10,}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!phoneRegex.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    
    if (formData.comment.trim().length > 500) {
      newErrors.comment = 'Comment must be less than 500 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: ''
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      console.log('Form submitted:', formData);
      alert('Registration submitted successfully!');
      setFormData({ name: '', email: '', phone: '', comment: '' });
      setErrors({});
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-rose-50 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md border border-rose-100">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-rose-600 mb-2">Registration</h2>
          <p className="text-rose-400">Join us today</p>
        </div>

        <div className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-rose-700 mb-2">
              Full Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className={`w-full px-4 py-3 border-2 ${errors.name ? 'border-red-400' : 'border-rose-200'} rounded-lg focus:border-rose-400 focus:outline-none transition-colors duration-200 bg-white text-gray-800 placeholder-rose-300`}
              placeholder="Enter your full name"
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-rose-700 mb-2">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className={`w-full px-4 py-3 border-2 ${errors.email ? 'border-red-400' : 'border-rose-200'} rounded-lg focus:border-rose-400 focus:outline-none transition-colors duration-200 bg-white text-gray-800 placeholder-rose-300`}
              placeholder="Enter your email"
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-rose-700 mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              className={`w-full px-4 py-3 border-2 ${errors.phone ? 'border-red-400' : 'border-rose-200'} rounded-lg focus:border-rose-400 focus:outline-none transition-colors duration-200 bg-white text-gray-800 placeholder-rose-300`}
              placeholder="Enter your phone number"
            />
            {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
          </div>

          <div>
            <label htmlFor="comment" className="block text-sm font-medium text-rose-700 mb-2">
              Comments
            </label>
            <textarea
              id="comment"
              name="comment"
              rows="4"
              value={formData.comment}
              onChange={handleChange}
              className={`w-full px-4 py-3 border-2 ${errors.comment ? 'border-red-400' : 'border-rose-200'} rounded-lg focus:border-rose-400 focus:outline-none transition-colors duration-200 bg-white text-gray-800 placeholder-rose-300 resize-none`}
              placeholder="Any additional comments..."
            ></textarea>
            {errors.comment && <p className="text-red-500 text-sm mt-1">{errors.comment}</p>}
          </div>

          <button
            onClick={handleSubmit}
            className="w-full cursor-pointer bg-gradient-to-r from-rose-400 to-rose-500 text-white font-semibold py-3 px-6 rounded-lg hover:from-rose-500 hover:to-rose-600 focus:outline-none focus:ring-4 focus:ring-rose-200 transition-all duration-200 transform hover:scale-105"
          >
            Register Now
          </button>
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm text-rose-400">
            Already have an account? 
            <span className="text-rose-600 font-medium cursor-pointer hover:text-rose-700 ml-1">
              Sign in
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}