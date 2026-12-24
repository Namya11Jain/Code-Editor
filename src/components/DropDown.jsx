import React from 'react';
import { Dropdown } from "flowbite-react";
import { LANGUAGE } from '../lang';

const DropDown = ({ lang, handleClick }) => {
  const languages = Object.entries(LANGUAGE);

  return (
    <div className="relative w-full">
      <div className="flex justify-between items-center px-4 py-2">
        <div className="w-1/4" />

        <div className="w-1/4 flex justify-end">
          <Dropdown
            label={lang ? lang.toUpperCase() : 'SELECT LANGUAGE'}
            inline
            className="text-gray-900 bg-white dark:bg-zinc-800 dark:text-gray-200 border dark:border-zinc-700 max-h-60 overflow-y-auto"
          >
            {languages.map(([key, label], index) => (
              <Dropdown.Item
                key={index}
                onClick={() => handleClick(key)}
                className="hover:bg-purple-50 dark:hover:bg-zinc-700 px-4 py-2 text-sm flex justify-between gap-4"
              >
                <span className="font-semibold">{key.toUpperCase()}</span>
                <span className="text-xs text-gray-400">{label}</span>
              </Dropdown.Item>
            ))}
          </Dropdown>
        </div>
      </div>
    </div>
  );
};

export default DropDown;
