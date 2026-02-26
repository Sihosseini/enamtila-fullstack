CREATE TABLE `artworks` (
	`id` int AUTO_INCREMENT NOT NULL,
	`artistId` int NOT NULL,
	`title` varchar(300) NOT NULL,
	`description` text,
	`category` enum('film','photography','painting','digital','mixed_media','sculpture') NOT NULL,
	`imageUrl` text NOT NULL,
	`year` int,
	`medium` varchar(200),
	`dimensions` varchar(100),
	`isForSale` boolean DEFAULT false,
	`price` decimal(10,2),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `artworks_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `eventRsvps` (
	`id` int AUTO_INCREMENT NOT NULL,
	`eventId` int NOT NULL,
	`userId` int NOT NULL,
	`status` enum('attending','maybe','cancelled') DEFAULT 'attending',
	`paidAmount` decimal(10,2),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `eventRsvps_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `events` (
	`id` int AUTO_INCREMENT NOT NULL,
	`title` varchar(300) NOT NULL,
	`description` text,
	`eventType` enum('moon_ceremony','dinner','workshop','art_show','performance','gathering') NOT NULL,
	`startTime` timestamp NOT NULL,
	`endTime` timestamp,
	`location` varchar(300),
	`tentId` int,
	`capacity` int,
	`price` decimal(10,2),
	`isSlidingScale` boolean DEFAULT false,
	`imageUrl` text,
	`organizerId` int NOT NULL,
	`isPublished` boolean DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `events_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `hostingRequests` (
	`id` int AUTO_INCREMENT NOT NULL,
	`guestId` int NOT NULL,
	`tentId` int,
	`city` varchar(100),
	`startDate` timestamp NOT NULL,
	`endDate` timestamp NOT NULL,
	`guestCount` int DEFAULT 1,
	`message` text,
	`status` enum('pending','approved','rejected','completed') DEFAULT 'pending',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `hostingRequests_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `marketplaceListings` (
	`id` int AUTO_INCREMENT NOT NULL,
	`sellerId` int NOT NULL,
	`title` varchar(300) NOT NULL,
	`description` text,
	`category` enum('artwork','print','service','workshop','commission') NOT NULL,
	`price` decimal(10,2) NOT NULL,
	`isSlidingScale` boolean DEFAULT false,
	`minPrice` decimal(10,2),
	`maxPrice` decimal(10,2),
	`imageUrl` text,
	`images` text,
	`stock` int DEFAULT 1,
	`isAvailable` boolean DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `marketplaceListings_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `menuItems` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(200) NOT NULL,
	`description` text,
	`category` enum('coffee','tea','elixir','food','pastry') NOT NULL,
	`price` decimal(10,2) NOT NULL,
	`tentId` int,
	`imageUrl` text,
	`isAvailable` boolean DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `menuItems_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `newsletterSubscriptions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`email` varchar(320) NOT NULL,
	`name` varchar(200),
	`language` varchar(10) DEFAULT 'en',
	`isActive` boolean DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `newsletterSubscriptions_id` PRIMARY KEY(`id`),
	CONSTRAINT `newsletterSubscriptions_email_unique` UNIQUE(`email`)
);
--> statement-breakpoint
CREATE TABLE `practitioners` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`practitionerType` enum('coach','healer','psychic','writer','artist','speaker') NOT NULL,
	`title` varchar(200),
	`specialty` varchar(300),
	`bio` text,
	`experience` text,
	`rate` decimal(10,2),
	`isSlidingScale` boolean DEFAULT false,
	`availability` text,
	`imageUrl` text,
	`isVerified` boolean DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `practitioners_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `radioShows` (
	`id` int AUTO_INCREMENT NOT NULL,
	`title` varchar(300) NOT NULL,
	`host` varchar(200),
	`description` text,
	`category` varchar(100),
	`schedule` varchar(200),
	`streamUrl` text,
	`imageUrl` text,
	`isLive` boolean DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `radioShows_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `shows` (
	`id` int AUTO_INCREMENT NOT NULL,
	`title` varchar(300) NOT NULL,
	`artist` varchar(200) NOT NULL,
	`description` text,
	`genre` varchar(100),
	`showDate` timestamp NOT NULL,
	`venue` varchar(300),
	`tentId` int,
	`price` decimal(10,2),
	`isSlidingScale` boolean DEFAULT true,
	`imageUrl` text,
	`ticketsAvailable` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `shows_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `tents` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(200) NOT NULL,
	`city` varchar(100) NOT NULL,
	`country` varchar(100) NOT NULL,
	`address` text,
	`description` text,
	`capacity` int,
	`amenities` text,
	`imageUrl` text,
	`contactEmail` varchar(320),
	`isActive` boolean DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `tents_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `users` MODIFY COLUMN `role` enum('user','admin','practitioner','artist') NOT NULL DEFAULT 'user';--> statement-breakpoint
ALTER TABLE `users` ADD `bio` text;--> statement-breakpoint
ALTER TABLE `users` ADD `avatar` text;--> statement-breakpoint
ALTER TABLE `users` ADD `city` varchar(100);--> statement-breakpoint
ALTER TABLE `users` ADD `language` varchar(10) DEFAULT 'en';