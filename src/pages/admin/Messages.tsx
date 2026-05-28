import React from 'react';
import { useMessages } from '../../context/MessageContext';
import { Trash2, Phone, Mail, Clock, Download } from 'lucide-react';

export default function Messages() {
  const { messages, deleteMessage } = useMessages();

  const handleExportCSV = () => {
    if (messages.length === 0) return;

    const headers = ['Name,Phone,Email,Message,Date'];
    
    const rows = messages.map(msg => {
      const escapedMessage = `"${msg.message.replace(/"/g, '""').replace(/\n/g, ' ')}"`;
      const date = new Date(msg.createdAt).toLocaleString();
      return `"${msg.fullName}","${msg.phoneNumber}","${msg.email}",${escapedMessage},"${date}"`;
    });

    const csvContent = headers.concat(rows).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `khp_inquiries_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Inquiry Messages</h1>
          <p className="text-sm text-slate-500 mt-1">Review contact inquiries and messages from clients.</p>
        </div>
        <button
          onClick={handleExportCSV}
          disabled={messages.length === 0}
          className="flex items-center gap-2 px-4 py-2 bg-[var(--color-primary)] text-white text-sm font-medium rounded shadow hover:bg-[var(--color-primary-light)] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <Download className="w-4 h-4" />
          Export CSV
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
        {messages.length === 0 ? (
          <div className="p-8 text-center text-slate-500">
            <p>No messages found.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500 border-b border-slate-200">
                  <th className="px-6 py-4 font-bold">Contact Details</th>
                  <th className="px-6 py-4 font-bold">Message</th>
                  <th className="px-6 py-4 font-bold">Date Received</th>
                  <th className="px-6 py-4 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {messages.map(msg => (
                  <tr key={msg.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 align-top">
                      <div className="font-bold text-slate-900">{msg.fullName}</div>
                      <div className="flex items-center text-sm text-slate-500 mt-1 gap-2">
                        <Phone className="w-3 h-3" />
                        <a href={`tel:${msg.phoneNumber}`} className="hover:text-[var(--color-primary)]">{msg.phoneNumber}</a>
                      </div>
                      <div className="flex items-center text-sm text-slate-500 mt-1 gap-2">
                        <Mail className="w-3 h-3" />
                        <a href={`mailto:${msg.email}`} className="hover:text-[var(--color-primary)]">{msg.email}</a>
                      </div>
                    </td>
                    <td className="px-6 py-4 align-top w-2/5">
                      <p className="text-sm text-slate-700 whitespace-pre-wrap">{msg.message}</p>
                    </td>
                    <td className="px-6 py-4 align-top">
                      <div className="flex items-center text-sm text-slate-500 gap-2">
                        <Clock className="w-4 h-4" />
                        {new Date(msg.createdAt).toLocaleString()}
                      </div>
                    </td>
                    <td className="px-6 py-4 align-top text-right">
                      <div className="flex justify-end gap-3">
                        <a
                          href={`tel:${msg.phoneNumber}`}
                          className="p-2 text-slate-400 hover:text-[var(--color-accent)] bg-white rounded-md border border-slate-200 shadow-sm transition-colors"
                          title="Call Client"
                        >
                          <Phone className="w-4 h-4" />
                        </a>
                        <button
                          onClick={() => {
                            if (window.confirm('Are you sure you want to delete this message?')) {
                              deleteMessage(msg.id);
                            }
                          }}
                          className="p-2 text-slate-400 hover:text-red-600 bg-white rounded-md border border-slate-200 shadow-sm transition-colors"
                          title="Delete Message"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
