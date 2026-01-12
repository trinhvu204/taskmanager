const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    status: {
        type: String,
        enum: ['TODO', 'IN_PROGRESS', 'REVIEW', 'DONE'],
        default: 'TODO'
    },
    priority: {
    type: String,
    // 👇 Thêm 'Thấp', 'Trung bình', 'Cao' vào đây
    enum: ['Low', 'Medium', 'High', 'Thấp', 'Trung bình', 'Cao'], 
    default: 'Trung bình'
},
    deadline: { type: Date },
    reporterId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, 
    assigneeId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    groupId: { type: String, default: "DEFAULT" }
}, { timestamps: true });

module.exports = mongoose.model('Task', taskSchema);