import React from 'react';
import { PRODUCTS } from '../data/productsData';
import { X, Trash2, Mail, Heart } from 'lucide-react';

export default function WishlistDrawer({ isOpen, onClose, wishlist, onToggleWishlist, onSelectProduct, onEnquireProduct }) {
  if (!isOpen) return null;

  const wishlistedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="modal-overlay animate-fadeIn z-50">
      <div className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-[#faf6f0] border-l border-[#c5a059]/40 p-6 shadow-2xl flex flex-col justify-between animate-slideLeft">
        
        {/* Drawer Header */}
        <div>
          <div className="flex items-center justify-between border-b border-[#3d291f]/10 pb-4 mb-6">
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-[#b88e4c] fill-[#b88e4c]/20" />
              <h3 className="font-italiana text-xl font-normal text-[#2c1d17]">Your Saved Favorites</h3>
              <span className="bg-[#c5a059]/20 border border-[#c5a059]/40 text-[#8c6a30] text-xs px-2 py-0.5 rounded-full font-montserrat font-bold">
                {wishlistedProducts.length}
              </span>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-[#f4ece1] text-[#7d6a5d] hover:text-[#2c1d17] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* List of Wishlist Products */}
          {wishlistedProducts.length === 0 ? (
            <div className="text-center py-16">
              <Heart className="w-12 h-12 text-[#7d6a5d]/40 mx-auto mb-3" />
              <p className="font-italiana text-lg text-[#2c1d17] mb-1">Your wishlist is empty</p>
              <p className="font-montserrat text-xs text-[#7d6a5d]">
                Click the heart icon on any jewelry piece to save it for later.
              </p>
            </div>
          ) : (
            <div className="space-y-4 max-h-[65vh] overflow-y-auto pr-1">
              {wishlistedProducts.map((product) => (
                <div
                  key={product.id}
                  className="glass-panel p-3 flex items-center gap-4 border-[#c5a059]/25 hover:border-[#b88e4c] transition-colors relative group bg-[#ffffff]"
                >
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-16 h-16 object-cover rounded-lg bg-[#f8f3ed] border border-[#c5a059]/20 shrink-0 cursor-pointer"
                    onClick={() => {
                      onSelectProduct(product);
                      onClose();
                    }}
                    onError={(e) => {
                      e.target.src = "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80";
                    }}
                  />

                  <div className="flex-1 min-w-0">
                    <span className="text-[9px] font-montserrat uppercase text-[#b88e4c] font-semibold block">
                      REF: {product.refNo}
                    </span>
                    <h4 
                      onClick={() => {
                        onSelectProduct(product);
                        onClose();
                      }}
                      className="font-italiana text-sm font-normal text-[#2c1d17] truncate cursor-pointer hover:text-[#b88e4c]"
                    >
                      {product.title}
                    </h4>
                    <p className="font-montserrat text-[10px] text-[#7d6a5d] mt-1">
                      {product.metal} • {product.gemstone}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        onEnquireProduct(product);
                        onClose();
                      }}
                      className="p-2 rounded-lg bg-[#3d291f] text-[#faf6f0] hover:bg-[#b88e4c] transition-colors cursor-pointer"
                      title="Inquire about this piece"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#d4af37]" />
                    </button>
                    <button
                      onClick={() => onToggleWishlist(product.id)}
                      className="p-2 rounded-lg bg-[#f4ece1] text-[#7d6a5d] hover:text-red-500 transition-colors cursor-pointer"
                      title="Remove"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        {wishlistedProducts.length > 0 && (
          <div className="border-t border-[#3d291f]/10 pt-4 mt-4">
            <button
              onClick={() => {
                onEnquireProduct(wishlistedProducts[0]);
                onClose();
              }}
              className="btn-chocolate w-full justify-center !py-3 !text-xs cursor-pointer"
            >
              <Mail className="w-4 h-4 text-[#d4af37]" />
              Inquire Wishlist (info@siagems.com)
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
