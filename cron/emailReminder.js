import dotenv from 'dotenv';
import nodemailer from 'nodemailer';
import { connectMongo } from '../lib/mongodb';
import Block from '../models/Block';
import { createClient } from '@supabase/supabase-js';

dotenv.config();
await connectMongo();

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

const now = new Date();
const tenMinLater = new Date(now.getTime() + 10 * 60000);

const blocks = await Block.find({
  startTime: { $gte: now, $lte: tenMinLater },
  notified: false
});

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

for (const block of blocks) {
  const { data: user } = await supabase.auth.admin.getUserById(block.userId);
  const email = user?.user?.email;

  if (email) {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Quiet Hour Reminder',
      text: `Hi! Your quiet hour starts at ${block.startTime.toLocaleTimeString()}. Get ready!`,
    });

    block.notified = true;
    await block.save();
  }
}
