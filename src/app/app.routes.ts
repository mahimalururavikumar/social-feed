import { Routes } from '@angular/router';
import { FeedComponent } from './features/feed/feed.component';
import { LoginComponent } from './auth/login/login.component';
import { ProfileComponent } from './features/profile/profile.component';
import { authGuard } from './core/auth.guard';

export const routes: Routes = [
    {path: '', component: FeedComponent, canActivate: [authGuard]}, //default route
    {path: 'feed', component: FeedComponent, canActivate: [authGuard] },
    {path: 'login', component: LoginComponent},
    {path: 'profile', component: ProfileComponent, canActivate: [authGuard] },
    {path: '**', redirectTo: 'feed'} //wildcard route

];