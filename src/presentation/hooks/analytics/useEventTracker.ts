// // src/presentation/hooks/analytics/useEventTracker.ts
// import { useCallback } from "react";
// import { useAuth } from "../api/useAuth";
//
// interface TrackEventParams {
//   category: string;
//   action: string;
//   label?: string;
//   value?: number;
//   userId?: string;
// }
//
// export const useEventTracker = () => {
//   const { user } = useAuth();
//
//   const trackEvent = useCallback(
//     (params: Omit<TrackEventParams, "userId">) => {
//       const eventData = {
//         ...params,
//         userId: user?.id,
//         timestamp: new Date().toISOString(),
//       };
//
//       // Track with multiple analytics services
//       console.log("Track event:", eventData);
//
//       // Google Analytics
//       if (typeof window !== "undefined" && (window as any).gtag) {
//         (window as any).gtag("event", params.action, {
//           event_category: params.category,
//           event_label: params.label,
//           value: params.value,
//         });
//       }
//
//       // Custom analytics API
//       // This could send to your backend analytics service
//     },
//     [user?.id],
//   );
//
//   // Pre-defined event trackers for common actions
//   const trackLearningEvent = useCallback(
//     (action: string, questionId?: string, facetId?: string) => {
//       trackEvent({
//         category: "Learning",
//         action,
//         label: questionId || facetId,
//       });
//     },
//     [trackEvent],
//   );
//
//   const trackUIEvent = useCallback(
//     (action: string, element?: string) => {
//       trackEvent({
//         category: "UI",
//         action,
//         label: element,
//       });
//     },
//     [trackEvent],
//   );
//
//   return {
//     trackEvent,
//     trackLearningEvent,
//     trackUIEvent,
//   };
// };
