import React, { createContext, useContext, useState } from 'react';
import { Property } from '../types';
import { MOCK_PROPERTIES } from '../data';

interface PropertyContextType {
  properties: Property[];
  updatePropertyStatus: (id: string, isAvailable: boolean) => void;
  deleteProperty: (id: string) => void;
  addProperty: (property: Property) => void;
  updateProperty: (property: Property) => void;
}

const PropertyContext = createContext<PropertyContextType | undefined>(undefined);

export function PropertyProvider({ children }: { children: React.ReactNode }) {
  const [properties, setProperties] = useState<Property[]>(MOCK_PROPERTIES);

  const updatePropertyStatus = (id: string, isAvailable: boolean) => {
    setProperties(prev => prev.map(p => p.id === id ? { ...p, isAvailable } : p));
  };

  const deleteProperty = (id: string) => {
    setProperties(prev => prev.filter(p => p.id !== id));
  };

  const addProperty = (newProperty: Property) => {
    setProperties(prev => [newProperty, ...prev]);
  };

  const updateProperty = (updatedProperty: Property) => {
    setProperties(prev => prev.map(p => p.id === updatedProperty.id ? updatedProperty : p));
  };

  return (
    <PropertyContext.Provider value={{ properties, updatePropertyStatus, deleteProperty, addProperty, updateProperty }}>
      {children}
    </PropertyContext.Provider>
  );
}

export function useProperties() {
  const context = useContext(PropertyContext);
  if (context === undefined) {
    throw new Error('useProperties must be used within a PropertyProvider');
  }
  return context;
}
