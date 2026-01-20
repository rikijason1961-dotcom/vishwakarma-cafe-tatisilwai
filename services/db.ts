
import { User, Booking, Service, AppSettings, Order, Product } from '../types';
import { SERVICES as INITIAL_SERVICES } from '../constants';

const USERS_KEY = 'vk_users';
const BOOKINGS_KEY = 'vk_bookings';
const SERVICES_KEY = 'vk_services';
const ORDERS_KEY = 'vk_orders';
const PRODUCTS_KEY = 'vk_products';
const CURRENT_USER_KEY = 'vk_current_user';
const SETTINGS_KEY = 'vk_settings';

const syncChannel = new BroadcastChannel('vk_hub_sync');

const DEFAULT_SETTINGS: AppSettings = {
  cafeName: 'Vishwakarma Computers',
  announcement: 'Special 20% Discount on Bulk Printouts this festive season!',
  address: 'Tatisilwai Chowk Near BEED Banglo, Po+Ps- Tatisilwai, Ranchi, Jharkhand-835103',
  phone: '7491021576',
  email: 'tatisilwai.cafe@gmail.com',
  workingHours: 'Mon - Sat: 9 AM - 8 PM',
  mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14652.893112108873!2d85.42232335!3d23.3439401!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f4e2424075b9f7%3A0x63d04736f1c79a93!2sTatisilwai%2C%20Jharkhand%20835103!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin'
};

const notifyDataChange = () => {
  window.dispatchEvent(new CustomEvent('vk-database-update'));
  syncChannel.postMessage('REFRESH_DATA');
};

export const onDatabaseUpdate = (callback: () => void) => {
  const handleUpdate = () => callback();
  window.addEventListener('vk-database-update', handleUpdate);
  syncChannel.onmessage = (event) => {
    if (event.data === 'REFRESH_DATA') callback();
  };
  return () => {
    window.removeEventListener('vk-database-update', handleUpdate);
  };
};

export const getAppSettings = (): AppSettings => {
  const settings = localStorage.getItem(SETTINGS_KEY);
  return settings ? JSON.parse(settings) : DEFAULT_SETTINGS;
};

export const saveAppSettings = (settings: AppSettings) => {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  notifyDataChange();
};

export const getStoredUsers = (): User[] => {
  const users = localStorage.getItem(USERS_KEY);
  return users ? JSON.parse(users) : [];
};

export const saveUser = (user: User) => {
  const users = getStoredUsers();
  users.push(user);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  notifyDataChange();
};

export const updateUser = (updatedUser: User) => {
  const users = getStoredUsers();
  const index = users.findIndex(u => u.id === updatedUser.id);
  if (index !== -1) {
    users[index] = updatedUser;
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    notifyDataChange();
  }
};

export const getStoredBookings = (): Booking[] => {
  const bookings = localStorage.getItem(BOOKINGS_KEY);
  return bookings ? JSON.parse(bookings) : [];
};

export const saveBooking = (booking: Booking) => {
  const bookings = getStoredBookings();
  bookings.push(booking);
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
  notifyDataChange();
};

export const updateBookingStatus = (id: string, status: Booking['status'], adminNotes?: string) => {
  const bookings = getStoredBookings();
  const index = bookings.findIndex(b => b.id === id);
  if (index !== -1) {
    bookings[index].status = status;
    if (adminNotes !== undefined) bookings[index].adminNotes = adminNotes;
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
    notifyDataChange();
  }
};

export const getStoredOrders = (): Order[] => {
  const orders = localStorage.getItem(ORDERS_KEY);
  return orders ? JSON.parse(orders) : [];
};

export const saveOrder = (order: Order) => {
  const orders = getStoredOrders();
  orders.push(order);
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  notifyDataChange();
};

export const updateOrderStatus = (id: string, status: Order['orderStatus']) => {
  const orders = getStoredOrders();
  const index = orders.findIndex(o => o.id === id);
  if (index !== -1) {
    orders[index].orderStatus = status;
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    notifyDataChange();
  }
};

export const getStoredServices = (): Service[] => {
  const services = localStorage.getItem(SERVICES_KEY);
  if (services === null) {
    const mapped = INITIAL_SERVICES.map(s => ({ ...s, isActive: true }));
    localStorage.setItem(SERVICES_KEY, JSON.stringify(mapped));
    return mapped as Service[];
  }
  try {
    return JSON.parse(services);
  } catch (e) {
    return [];
  }
};

export const saveService = (service: Service) => {
  const services = getStoredServices();
  services.push(service);
  localStorage.setItem(SERVICES_KEY, JSON.stringify(services));
  notifyDataChange();
};

export const updateService = (updatedService: Service) => {
  const services = getStoredServices();
  const index = services.findIndex(s => s.id === updatedService.id);
  if (index !== -1) {
    services[index] = updatedService;
    localStorage.setItem(SERVICES_KEY, JSON.stringify(services));
    notifyDataChange();
  }
};

export const deleteService = (id: string) => {
  const services = getStoredServices().filter(s => s.id !== id);
  localStorage.setItem(SERVICES_KEY, JSON.stringify(services));
  notifyDataChange();
};

export const getStoredProducts = (): Product[] => {
  const products = localStorage.getItem(PRODUCTS_KEY);
  if (products === null) {
    const productsData: Product[] = [
      { 
        id: 'laptop-1', 
        name: 'HP EliteBook 840 G5', 
        category: 'Laptop', 
        price: 18500, 
        description: 'Core i5 8th Gen, 8GB RAM, 256GB SSD. Perfect for official and student work.', 
        specs: '14" FHD Display, 3 Hours Battery, Backlit Keyboard', 
        stock: 5, 
        image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800&q=80',
        images: [
          'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800&q=80',
          'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&q=80',
          'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=80'
        ],
        condition: 'Excellent'
      },
      { 
        id: 'printer-1', 
        name: 'HP Laserjet 1020 Plus', 
        category: 'Printer', 
        price: 7500, 
        description: 'B/W Laser Printer, Refurbished. Known for low maintenance and high speed.', 
        specs: 'Original Toner, 14ppm Speed, USB Connectivity', 
        stock: 3, 
        image: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=800&q=80',
        images: [
          'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=800&q=80',
          'https://images.unsplash.com/photo-1563223552-30d01fda3eaa?w=800&q=80'
        ],
        condition: 'Like New'
      },
      { 
        id: 'toner-1', 
        name: '12A Laserjet Toner', 
        category: 'Part', 
        price: 450, 
        description: 'Compatible Toner for 1020 Plus. High yield and premium quality.', 
        specs: '2000 Page Yield, Factory Sealed', 
        stock: 15, 
        image: 'https://images.unsplash.com/photo-1599420186946-7b6fb4e297f0?w=800&q=80',
        images: [
          'https://images.unsplash.com/photo-1599420186946-7b6fb4e297f0?w=800&q=80'
        ],
        condition: 'Brand New'
      }
    ];
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(productsData));
    return productsData;
  }
  try {
    return JSON.parse(products);
  } catch (e) {
    return [];
  }
};

export const saveProduct = (product: Product) => {
  const products = getStoredProducts();
  products.push(product);
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
  notifyDataChange();
};

export const updateProduct = (updatedProduct: Product) => {
  const products = getStoredProducts();
  const index = products.findIndex(p => p.id === updatedProduct.id);
  if (index !== -1) {
    products[index] = updatedProduct;
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
    notifyDataChange();
  }
};

export const deleteProduct = (id: string) => {
  const products = getStoredProducts().filter(p => p.id !== id);
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
  notifyDataChange();
};

export const getCurrentUser = (): User | null => {
  const user = localStorage.getItem(CURRENT_USER_KEY);
  return user ? JSON.parse(user) : null;
};

export const setCurrentUser = (user: User | null) => {
  if (user) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(CURRENT_USER_KEY);
  }
};
