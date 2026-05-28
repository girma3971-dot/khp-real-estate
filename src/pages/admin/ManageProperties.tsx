import React from 'react';
import { useProperties } from '../../context/PropertyContext';
import { Pencil, Trash2, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../../utils';

export default function ManageProperties() {
  const { properties, updatePropertyStatus, deleteProperty } = useProperties();

  const handleToggleStatus = (id: string, currentStatus: boolean) => {
    updatePropertyStatus(id, !currentStatus);
  };

  const handleDelete = (id: string, title: string) => {
    if (window.confirm(`Are you sure you want to delete "${title}"?`)) {
      deleteProperty(id);
    }
  };

  return (
    <div className="space-y-6">
      <div className="sm:flex sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Manage Properties</h2>
          <p className="mt-1 text-sm text-slate-500">
            A list of all properties in your account including their name, location, pricing, and status.
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <Link
            to="/admin/properties/add"
            className="inline-flex items-center justify-center rounded-md border border-transparent bg-[var(--color-primary)] px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-[var(--color-primary-light)] focus:outline-none transition-colors"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Property
          </Link>
        </div>
      </div>

      <div className="mt-8 flex flex-col">
        <div className="-my-2 -mx-4 overflow-x-auto sm:-mx-6 lg:-mx-8">
          <div className="inline-block min-w-full py-2 align-middle md:px-6 lg:px-8">
            <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
              <table className="min-w-full divide-y divide-slate-300">
                <thead className="bg-slate-50">
                  <tr>
                    <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-slate-900 sm:pl-6">
                      Property
                    </th>
                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-slate-900">
                      Neighborhood
                    </th>
                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-slate-900">
                      Price/mo
                    </th>
                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-slate-900">
                      Status
                    </th>
                    <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6">
                      <span className="sr-only">Actions</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {properties.map((property) => (
                    <tr key={property.id} className="hover:bg-slate-50 transition-colors">
                      <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm sm:pl-6">
                        <div className="flex items-center">
                          <div className="h-10 w-10 flex-shrink-0">
                            <img className="h-10 w-10 rounded-md object-cover" src={property.imageUrls[0]} alt="" />
                          </div>
                          <div className="ml-4">
                            <div className="font-medium text-slate-900">{property.title}</div>
                            <div className="text-slate-500">{property.propertyType} {property.bedrooms > 0 ? `• ${property.bedrooms} Beds` : ''}</div>
                          </div>
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-slate-500">
                        {property.neighborhood}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-slate-500 font-medium">
                        {property.currency === 'UGX' ? 'UGX ' : '$'}{property.priceMonthly.toLocaleString()}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-slate-500">
                        <button
                          onClick={() => handleToggleStatus(property.id, property.isAvailable)}
                          className={cn(
                            "inline-flex rounded-full px-2 text-xs font-semibold leading-5 cursor-pointer hover:opacity-80 transition-opacity",
                            property.isAvailable ? "bg-green-100 text-green-800" : "bg-slate-100 text-slate-800"
                          )}
                        >
                          {property.isAvailable ? 'Available' : 'Rented'}
                        </button>
                      </td>
                      <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                        <div className="flex items-center justify-end gap-3">
                          <button className="text-slate-400 hover:text-[var(--color-primary)] transition-colors">
                            <Pencil className="h-5 w-5" />
                          </button>
                          <button 
                            onClick={() => handleDelete(property.id, property.title)}
                            className="text-slate-400 hover:text-red-500 transition-colors"
                          >
                            <Trash2 className="h-5 w-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {properties.length === 0 && (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-sm text-slate-500">
                        No properties found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
