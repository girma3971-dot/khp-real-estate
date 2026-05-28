import React from 'react';
import { useProperties } from '../../context/PropertyContext';
import { Building2, CheckCircle, Home, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { properties } = useProperties();
  
  const totalListings = properties.length;
  const activeListings = properties.filter(p => p.isAvailable).length;
  const rentedListings = totalListings - activeListings;
  
  const totalValue = properties.reduce((acc, curr) => acc + curr.priceMonthly, 0);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Dashboard Overview</h2>
        <p className="mt-1 text-sm text-slate-500">
          A summary of your current portfolio and activity.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {/* Stat 1 */}
        <div className="bg-white overflow-hidden shadow-sm rounded-lg border border-slate-100">
          <div className="p-5 flex items-center">
            <div className="flex-shrink-0 bg-slate-100 rounded-md p-3">
              <Building2 className="h-6 w-6 text-slate-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-slate-500 truncate">Total Properties</dt>
                <dd className="text-2xl font-bold text-slate-900">{totalListings}</dd>
              </dl>
            </div>
          </div>
        </div>

        {/* Stat 2 */}
        <div className="bg-white overflow-hidden shadow-sm rounded-lg border border-slate-100">
          <div className="p-5 flex items-center">
            <div className="flex-shrink-0 bg-emerald-100 rounded-md p-3">
              <CheckCircle className="h-6 w-6 text-emerald-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-slate-500 truncate">Active / Available</dt>
                <dd className="text-2xl font-bold text-slate-900">{activeListings}</dd>
              </dl>
            </div>
          </div>
        </div>

        {/* Stat 3 */}
        <div className="bg-white overflow-hidden shadow-sm rounded-lg border border-slate-100">
          <div className="p-5 flex items-center">
            <div className="flex-shrink-0 bg-slate-100 rounded-md p-3">
              <Home className="h-6 w-6 text-slate-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-slate-500 truncate">Rented / Off-Market</dt>
                <dd className="text-2xl font-bold text-slate-900">{rentedListings}</dd>
              </dl>
            </div>
          </div>
        </div>

        {/* Stat 4 */}
        <div className="bg-white overflow-hidden shadow-sm rounded-lg border border-slate-100">
          <div className="p-5 flex items-center">
            <div className="flex-shrink-0 bg-amber-100 rounded-md p-3">
              <TrendingUp className="h-6 w-6 text-amber-600" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-slate-500 truncate">Est. Potential Flow</dt>
                <dd className="text-lg font-bold text-slate-900 truncate">${totalValue.toLocaleString()}/mo</dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <h3 className="text-lg font-medium text-slate-900 mb-4">Quick Actions</h3>
        <div className="flex gap-4">
          <Link to="/admin/properties/add" className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)]">
            Add New Property
          </Link>
          <Link to="/admin/properties" className="inline-flex items-center px-4 py-2 border border-slate-300 text-sm font-medium rounded-md shadow-sm text-slate-700 bg-white hover:bg-slate-50">
            View All Properties
          </Link>
        </div>
      </div>
    </div>
  );
}
