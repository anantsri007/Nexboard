import React from 'react';
import '../styles/ProductForm.css';

const ProductForm = ({ darkMode, activeTab }) => {
  return (
    <div className={`content ${darkMode ? 'dark' : ''}`}>
      <div className="breadcrumb">
        Dashboard &gt; Product &gt; {activeTab === 'sneakers' ? 'Sneakers' : 'Product'} &gt; 
        <span className="text-primary">Add Product</span>
      </div>
      
      <div className="product-form-row">
        <div className="product-form-col-8">
          <div className="card">
            <div className="card-header">
              <h5>Product Information</h5>
              <p>Lorem ipsum dolor sit amet consectetur. Non ac rutela aliquam tempor in velit mattis.</p>
            </div>
            <div className="card-body">
              <div className="form-group">
                <label>SKU</label>
                <input type="text" className="form-control" placeholder="Input no SKU" />
              </div>
              
              <div className="form-group">
                <label>Product Name</label>
                <input type="text" className="form-control" placeholder="Input product name" />
              </div>
              
              <div className="form-row">
                <div className="form-col-6">
                  <div className="form-group">
                    <label>Size</label>
                    <input type="text" className="form-control" placeholder="Input Price" />
                  </div>
                </div>
                <div className="form-col-6">
                  <div className="form-group">
                    <label>Color</label>
                    <input type="text" className="form-control" placeholder="Color" />
                  </div>
                </div>
              </div>
              
              <div className="form-row">
                <div className="form-col-6">
                  <div className="form-group">
                    <label>Product Category</label>
                    <select className="form-control">
                      <option>Select product category</option>
                    </select>
                  </div>
                </div>
                <div className="form-col-6">
                  <div className="form-group">
                    <label>Price</label>
                    <input type="text" className="form-control" placeholder="Input Price" />
                  </div>
                </div>
              </div>
              
              <div className="form-group">
                <label>Quantity</label>
                <input type="text" className="form-control" placeholder="Input stock" />
              </div>
              
              <div className="form-group">
                <label>Status Product</label>
                <select className="form-control">
                  <option>Select Status product</option>
                </select>
              </div>
            </div>
          </div>
        </div>
        
        <div className="product-form-col-4">
          <div className="card">
            <div className="card-header">
              <h5>Image Product</h5>
              <p>Note: Format photos SVG, PNG, or JPG (Max size 4mb)</p>
            </div>
            <div className="card-body">
              <div className="image-upload-grid">
                <div className="image-upload-box">
                  <i className="upload-icon">📷</i>
                  <span>Photo 1</span>
                </div>
                <div className="image-upload-box">
                  <i className="upload-icon">📷</i>
                  <span>Photo 2</span>
                </div>
                <div className="image-upload-box">
                  <i className="upload-icon">📷</i>
                  <span>Photo 3</span>
                </div>
                <div className="image-upload-box">
                  <i className="upload-icon">📷</i>
                  <span>Photo 4</span>
                </div>
              </div>
              <button className="btn btn-primary btn-full">Save Product</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductForm;