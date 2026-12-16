window.OneSignalDeferred = window.OneSignalDeferred || [];
OneSignalDeferred.push(async function(OneSignal) {
  await OneSignal.init({
    appId: 
"
d76bda7b-7324-41ca-a470-8c22c3582965
"
,
    serviceWorkerParam: { scope: 
"
/sssjl-rate/
"
 },
    serviceWorkerPath: 
"
/sssjl-rate/OneSignalSDKWorker.js
"
  });
});
async function enableAlerts() {
  if (!(
"
Notification
"
 in window)) {
    alert(
"
Browser not supported
"
);
    return;
  }
  const p = await Notification.requestPermission();
  if (p === 
"
granted
"
) {
    OneSignalDeferred.push(async function(os) {
      await os.User.PushSubscription.optIn();
      alert(
"
Alerts Enabled! Rate maarina automatic notification varum.
"
);
    });
  } else {
    alert(
"
Please allow notifications in browser settings.
"
);
  }
}