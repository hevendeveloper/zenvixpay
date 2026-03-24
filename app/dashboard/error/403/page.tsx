export default function ForbiddenPage() {
     return (
          <div className="flex h-screen items-center justify-center">
               <div className="text-center">
                    <h1 className="text-4xl font-bold mb-4">403 Forbidden</h1>
                    <p className="mb-6">You do not have permission to access this page.</p>
                    <a href="/" className="text-blue-600 underline">Go Home</a>
               </div>
          </div>
     );
}
