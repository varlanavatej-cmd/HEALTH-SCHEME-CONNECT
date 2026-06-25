import React, { useState } from 'react';
import { Ambulance } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const AmbulanceButton: React.FC = () => {
  const { t } = useLanguage();
  const [showPopup, setShowPopup] = useState(false);

  const handleClick = () => {
    setShowPopup(true);
  };

  const handleConfirm = () => {
    setShowPopup(false);
    window.location.href = 'tel:108';
  };

  const handleCancel = () => {
    setShowPopup(false);
  };

  return (
    <>
      <button
        onClick={handleClick}
        className="fixed left-6 bottom-24 z-50 p-4 bg-white dark:bg-gray-800 text-red-600 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 hover:scale-110 hover:-translate-y-1 flex items-center justify-center focus:outline-none border-4 border-white dark:border-gray-900 group"
        aria-label="Call Ambulance"
        title="Call Ambulance"
      >
        <Ambulance size={32} className="text-red-600" />
      </button>

      {showPopup && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-bg-primary p-6 rounded-xl shadow-2xl max-w-sm w-full mx-4 transform transition-all">
            <div className="flex items-center justify-center w-16 h-16 mx-auto bg-red-100 rounded-full mb-4">
              <Ambulance size={32} className="text-red-600" />
            </div>
            <h3 className="text-xl font-bold text-center text-text-primary mb-2">
              Emergency Call
            </h3>
            <p className="text-center text-text-secondary mb-6">
              Confirm to make a call to 108?
            </p>
            <div className="flex space-x-3">
              <button
                onClick={handleCancel}
                className="flex-1 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirm}
                className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors shadow-md shadow-red-500/30"
              >
                Confirm Call
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AmbulanceButton;
