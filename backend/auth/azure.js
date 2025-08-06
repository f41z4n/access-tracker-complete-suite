const passport = require('passport');
const OIDCStrategy = require('passport-azure-ad').OIDCStrategy;

passport.use(new OIDCStrategy({
  identityMetadata: process.env.AZURE_METADATA,
  clientID: process.env.AZURE_CLIENT_ID,
  responseType: 'code',
  responseMode: 'form_post',
  redirectUrl: process.env.AZURE_REDIRECT,
  allowHttpForRedirectUrl: true,
  clientSecret: process.env.AZURE_CLIENT_SECRET,
  validateIssuer: false,
  passReqToCallback: false
}, (iss, sub, profile, accessToken, refreshToken, done) => {
  return done(null, profile);
}));

passport.serializeUser((user, done) => done(null, user));
passport.deserializeUser((obj, done) => done(null, obj));
