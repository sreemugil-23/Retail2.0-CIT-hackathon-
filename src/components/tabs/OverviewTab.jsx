import React, { useState, useMemo } from 'react';
import { Package, Plus, ExternalLink, Search } from 'lucide-react';

/**
 * OverviewTab – table of all scanned products with search.
 */
export default function OverviewTab({ scrapedData }) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredData = useMemo(() => {
    if (!searchQuery.trim()) return scrapedData;
    const q = searchQuery.toLowerCase();
    return scrapedData.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.competitor.toLowerCase().includes(q)
    );
  }, [scrapedData, searchQuery]);

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">
          <Package size={20} className="icon-blue" /> Scanned Products
        </h3>
        <button className="link-btn">
          <Plus size={16} /> Add My Inventory
        </button>
      </div>

      {/* Search Bar */}
      <div className="search-bar-wrapper">
        <div className="search-input-container">
          <Search size={20} className="search-icon" />
          <input
            type="text"
            placeholder="Search products, competitors..."
            className="search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <span className="search-result-count">
              {filteredData.length} result{filteredData.length !== 1 ? 's' : ''}
            </span>
          )}
        </div>
      </div>

      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>Product Name</th>
              <th>Competitor</th>
              <th>Price</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.length > 0 ? (
              filteredData.map((item) => (
                <tr key={item.id}>
                  <td className="cell-product">{item.name}</td>
                  <td>
                    <span className="competitor-badge">{item.competitor}</span>
                  </td>
                  <td className="cell-price">₹{item.price.toLocaleString('en-IN')}</td>
                  <td>
                    <button className="icon-btn">
                      <ExternalLink size={16} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="search-empty">
                  No products found matching "<strong>{searchQuery}</strong>"
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
