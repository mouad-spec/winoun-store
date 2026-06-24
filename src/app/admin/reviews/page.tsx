import { AdminHeader } from '@/components/admin/ui';
import { ReviewModeration } from '@/components/admin/review-moderation';

export default function AdminReviewsPage() {
  return (
    <div>
      <AdminHeader title="Review Moderation" subtitle="Approve, flag or remove customer reviews." />
      <ReviewModeration />
    </div>
  );
}
