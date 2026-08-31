import React from 'react';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Button } from '../ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '../ui/avatar';
import { LogOut, User2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { USER_API_END_POINT } from '@/utils/constant';
import { setUser } from '@/redux/authSlice';
import { toast } from 'sonner';

const Navbar = () => {
    const { user } = useSelector(store => store.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const logoutHandler = async () => {
        try {
            const res = await axios.get(`${USER_API_END_POINT}/logout`, { withCredentials: true });
            if (res.data.success) {
                dispatch(setUser(null));
                navigate("/");
                toast.success(res.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message || "Logout failed");
        }
    };

    return (
        <div className="bg-white border-b sticky top-0 z-50 shadow-sm">
            <div className="flex items-center justify-between mx-auto max-w-7xl h-16 px-4">
                {/* Logo */}
                <div>
                    <h1 className="text-2xl font-bold">
                        Hir<span className="text-[#F83002]">NeXt</span>
                    </h1>
                </div>

                {/* Navigation + User Section */}
                <div className="flex items-center gap-12">
                    {/* Navigation Links */}
                    <ul className="flex font-medium items-center gap-6 text-sm">
                        {user && user.role === 'recruiter' ? (
                            <>
                                <li><Link to="/admin/companies" className="hover:text-[#F83002] transition-colors">Companies</Link></li>
                                <li><Link to="/admin/jobs" className="hover:text-[#F83002] transition-colors">Jobs</Link></li>
                            </>
                        ) : (
                            <>
                                <li><Link to="/" className="hover:text-[#F83002] transition-colors">Home</Link></li>
                                <li><Link to="/jobs" className="hover:text-[#F83002] transition-colors">Jobs</Link></li>
                                <li><Link to="/browse" className="hover:text-[#F83002] transition-colors">Browse</Link></li>
                                <li><Link to="/chat" className="hover:text-[#F83002] transition-colors">Chat-Bot</Link></li>
                            </>
                        )}
                    </ul>

                    {/* Auth Section */}
                    {!user ? (
                        <div className="flex items-center gap-3">
                            <Link to="/login">
                                <Button variant="outline" className="rounded-full">Login</Button>
                            </Link>
                            <Link to="/signup">
                                <Button className="bg-[#6A38C2] hover:bg-[#5b30a6] rounded-full">Signup</Button>
                            </Link>
                        </div>
                    ) : (
                        <Popover>
                            <PopoverTrigger asChild>
                                <Avatar className="cursor-pointer ring-2 ring-offset-2 ring-[#F83002]/20 hover:ring-[#F83002] transition-all">
                                    <AvatarImage 
                                        src={user?.profile?.profilePhoto} 
                                        alt={user?.fullname} 
                                    />
                                    <AvatarFallback className="bg-[#6A38C2] text-white font-medium">
                                        {user?.fullname?.split(' ').map(n => n[0]).join('').toUpperCase()}
                                    </AvatarFallback>
                                </Avatar>
                            </PopoverTrigger>

                            <PopoverContent className="w-80 p-4" align="end">
                                <div className="space-y-4">
                                    {/* User Info */}
                                    <div className="flex gap-3">
                                        <Avatar className="h-12 w-12">
                                            <AvatarImage 
                                                src={user?.profile?.profilePhoto} 
                                                alt={user?.fullname} 
                                            />
                                            <AvatarFallback className="bg-[#6A38C2] text-white text-lg">
                                                {user?.fullname?.split(' ').map(n => n[0]).join('').toUpperCase()}
                                            </AvatarFallback>
                                        </Avatar>

                                        <div className="flex-1 min-w-0">
                                            <h4 className="font-semibold text-base truncate">{user?.fullname}</h4>
                                            <p className="text-sm text-muted-foreground line-clamp-2">
                                                {user?.profile?.bio || "No bio available"}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="space-y-1 border-t pt-3">
                                        {user?.role === 'student' && (
                                            <Button 
                                                variant="ghost" 
                                                className="w-full justify-start gap-2 text-left"
                                                asChild
                                            >
                                                <Link to="/profile">
                                                    <User2 className="h-4 w-4" />
                                                    View Profile
                                                </Link>
                                            </Button>
                                        )}

                                        <Button 
                                            variant="ghost" 
                                            className="w-full justify-start gap-2 text-left text-red-600 hover:text-red-700 hover:bg-red-50"
                                            onClick={logoutHandler}
                                        >
                                            <LogOut className="h-4 w-4" />
                                            Logout
                                        </Button>
                                    </div>
                                </div>
                            </PopoverContent>
                        </Popover>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Navbar;