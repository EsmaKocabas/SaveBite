
import { NavLink } from 'react-router-dom';
import {
    Leaf,
    LayoutGrid,
    Archive,
    Radar,
    ChefHat,
    LogOut
} from 'lucide-react';

const menuItems = [
    { name: 'Genel Bakış', path: '/', icon: LayoutGrid },
    { name: 'Kilerim', path: '/pantry', icon: Archive },
    { name: 'SKT Radarı', path: '/expiry-radar', icon: Radar },
    { name: 'Yemek Tarifleri', path: '/recipes', icon: ChefHat },
    { name: 'Sıfır Atık', path: '/zero-waste', icon: Leaf }
];

function Sidebar({ onLogout }) {
    return (
        <aside className="sidebar">

            <NavLink to="/" className="sidebar-logo">
                <div className="logo-icon">
                    <Leaf size={26} />
                </div>
                <span>SaveBite.</span>
            </NavLink>

            <div className="sidebar-menu">
                <p className="menu-label">MENÜ</p>

                <nav className="sidebar-navigation">
                    {menuItems.map(({ name, path, icon: Icon }) => (
                        <NavLink
                            key={path}
                            to={path}
                            end={path === '/'}
                            className={({ isActive }) =>
                                `sidebar-link ${isActive ? 'active' : ''}`
                            }
                        >
                            <Icon size={21} strokeWidth={1.8} />
                            <span>{name}</span>
                        </NavLink>
                    ))}
                </nav>
            </div>

            <div className="sidebar-bottom">

                <div className="sustainability-card">
                    <div className="sustainability-icon">
                        <Leaf size={19} />
                    </div>

                    <h4>Az atık, çok etki.</h4>
                    <p>Her lokma bir fark yaratır.</p>

                    <Leaf
                        className="decorative-leaf"
                        size={95}
                        strokeWidth={0.7}
                    />
                </div>

                <button
                    type="button"
                    className="logout-button"
                    onClick={onLogout}
                >
                    <LogOut size={20} strokeWidth={1.8} />
                    <span>Çıkış Yap</span>
                </button>

            </div>
        </aside>
    );
}

export default Sidebar;
