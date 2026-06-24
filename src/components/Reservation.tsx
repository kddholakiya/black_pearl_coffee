"use client";

import * as React from "react";
import { Calendar, Clock, Users, Utensils, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";

export default function Reservation() {
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "",
    specialRequests: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Reservation submitted:", formData);
    // Handle reservation submission here
  };

  const timeSlots = [
    "7:00 AM", "8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM",
    "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM",
    "5:00 PM", "6:00 PM", "7:00 PM", "8:00 PM"
  ];

  return (
    <section id="reservation" className="py-24 bg-neutral-950 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(180,83,9,0.05),transparent_50%)]" />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-amber-500 uppercase tracking-widest mb-2">
            Reservation
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-50 mb-4">
            Reserve Your Table
          </h2>
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-neutral-400">
            Book your perfect coffee experience. Reserve your table now and enjoy our 
            exceptional blends in a cozy atmosphere.
          </p>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Reservation Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Why Reserve */}
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-950/40 border border-amber-900/30 text-amber-500 flex-shrink-0">
                <Calendar className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-neutral-100 mb-1">Easy Booking</h3>
                <p className="text-neutral-400 leading-relaxed">
                  Reserve your table in just a few clicks. Choose your preferred date and time 
                  that suits your schedule.
                </p>
              </div>
            </div>

            {/* Flexible Timing */}
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-950/40 border border-amber-900/30 text-amber-500 flex-shrink-0">
                <Clock className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-neutral-100 mb-1">Flexible Timing</h3>
                <p className="text-neutral-400 leading-relaxed">
                  Open from 7:00 AM to 9:00 PM. Book a morning coffee or an evening gathering 
                  with friends and family.
                </p>
              </div>
            </div>

            {/* Group Reservations */}
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-950/40 border border-amber-900/30 text-amber-500 flex-shrink-0">
                <Users className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-neutral-100 mb-1">Group Seating</h3>
                <p className="text-neutral-400 leading-relaxed">
                  Whether it's an intimate date or a group celebration, we can accommodate 
                  parties of all sizes with our flexible seating arrangements.
                </p>
              </div>
            </div>

            {/* Special Experience */}
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-950/40 border border-amber-900/30 text-amber-500 flex-shrink-0">
                <Utensils className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-neutral-100 mb-1">Premium Experience</h3>
                <p className="text-neutral-400 leading-relaxed">
                  Enjoy our signature coffee blends, artisan pastries, and exceptional service 
                  in a beautifully designed space.
                </p>
              </div>
            </div>

            {/* Additional Info Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="p-6 rounded-2xl border border-neutral-800 bg-neutral-900/40"
            >
              <h4 className="text-lg font-bold text-neutral-100 mb-4">Reservation Guidelines</h4>
              <ul className="space-y-3">
                {[
                  "Reservations are held for 15 minutes past the scheduled time",
                  "For parties larger than 8, please call us directly",
                  "Cancellation required at least 2 hours in advance",
                  "Special requests can be noted in your reservation"
                ].map((guideline, index) => (
                  <li key={index} className="flex items-start gap-3 text-neutral-400">
                    <Check className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
                    <span>{guideline}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>

          {/* Reservation Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6 p-8 rounded-2xl border border-neutral-800 bg-neutral-900/40">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-neutral-300 mb-2">
                    Full Name
                  </label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Doe"
                    className="border-neutral-800 bg-neutral-950/50 text-neutral-100 placeholder:text-neutral-600 focus-visible:border-amber-700"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-neutral-300 mb-2">
                    Email Address
                  </label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@example.com"
                    className="border-neutral-800 bg-neutral-950/50 text-neutral-100 placeholder:text-neutral-600 focus-visible:border-amber-700"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-neutral-300 mb-2">
                  Phone Number
                </label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+1 (212) 555-1234"
                  className="border-neutral-800 bg-neutral-950/50 text-neutral-100 placeholder:text-neutral-600 focus-visible:border-amber-700"
                  required
                />
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="date" className="block text-sm font-semibold text-neutral-300 mb-2">
                    Date
                  </label>
                  <Input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="border-neutral-800 bg-neutral-950/50 text-neutral-100 placeholder:text-neutral-600 focus-visible:border-amber-700"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="time" className="block text-sm font-semibold text-neutral-300 mb-2">
                    Time
                  </label>
                  <select
                    id="time"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full border border-neutral-800 rounded-lg bg-neutral-950/50 px-4 py-3 text-neutral-100 focus-visible:border-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700/20 transition-all"
                    required
                  >
                    <option value="">Select time</option>
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="guests" className="block text-sm font-semibold text-neutral-300 mb-2">
                  Number of Guests
                </label>
                <select
                  id="guests"
                  value={formData.guests}
                  onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                  className="w-full border border-neutral-800 rounded-lg bg-neutral-950/50 px-4 py-3 text-neutral-100 focus-visible:border-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700/20 transition-all"
                  required
                >
                  <option value="">Select guests</option>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                    <option key={num} value={num}>{num} Guest{num > 1 ? 's' : ''}</option>
                  ))}
                  <option value="9+">9+ Guests</option>
                </select>
              </div>

              <div>
                <label htmlFor="specialRequests" className="block text-sm font-semibold text-neutral-300 mb-2">
                  Special Requests (Optional)
                </label>
                <textarea
                  id="specialRequests"
                  value={formData.specialRequests}
                  onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                  placeholder="Any dietary restrictions, special occasions, seating preferences..."
                  rows={4}
                  className="w-full border border-neutral-800 rounded-lg bg-neutral-950/50 px-4 py-3 text-neutral-100 placeholder:text-neutral-600 focus-visible:border-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700/20 transition-all"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-amber-700 to-amber-800 hover:from-amber-600 hover:to-amber-700 text-white border-0 py-6 text-base shadow-lg shadow-amber-900/30"
              >
                Reserve Now
                <Check className="ml-2 h-5 w-5" />
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}