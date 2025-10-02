import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';

export default function HeaderClient() {
    return (
        <header className="header bg-light py-3 border-bottom">
            <div className="container d-flex align-items-center justify-content-between">
                
                {/* Logo */}
                <div className="logo">
                    <Link to="/" className="navbar-brand fw-bold fs-4 text-dark text-decoration-none">
                        EV Store
                    </Link>
                </div>

                {/* Menu */}
                <nav className="nav-menu">
                    <ul className="nav">
                        <li className="nav-item">
                            <Link className="nav-link text-dark" to="/">Trang chủ</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link text-dark" to="/san-pham">Sản phẩm</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link text-dark" to="/gioi-thieu">Giới thiệu</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link text-dark" to="/lien-he">Liên hệ</Link>
                        </li>
                    </ul>
                </nav>

                {/* Đăng nhập / Đăng ký */}
                <div className="auth-links d-flex align-items-center">
                    <Link className="text-dark text-decoration-none me-2" to="/login">Đăng nhập</Link>
                    <span className="mx-1">/</span>
                    <Link className="text-dark text-decoration-none ms-2" to="/dang-ky">Đăng ký</Link>
                </div>
            </div>
        </header>
    );
}
