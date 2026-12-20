'use strict';

angular.module('customstats').controller('customstats.admin_game.edit_game_controller', ['$scope', '$app', '$leagueapi', '$timeout', '$phpdate', '$q', function($scope, $app, $leagueapi, $timeout, $phpdate, $q){

	$scope.view = {
		status  			: null,
		config 				: null,
		entry 				: null,
		entry_edit 			: null,
		source_list 		: [],
		player_list			: [],
		champion_list 		: [],
		custom_game_list	: [],
		game_metadata 		: null,
		status_list  		: {
			0				: 'Active',
			1 				: 'Canceled',
			},
		changelog_translation : {
			creep_score		: 'CS',
			kills			: 'Kills',
			deaths			: 'Deaths',
			assists			: 'Assists',
			gold 			: 'Gold',
			summoner_one	: 'Summoner One (D)',
			summoner_two 	: 'Summoner Two (F)',
			level 			: 'Level',
			position		: 'Position',
			championID 		: 'champion-ID',
			playerID 		: 'player-ID',
			sourceID		: 'Source-ID',
			canceled		: 'Status', // Fix me
			gameDate		: 'Match Date',
			duration		: 'Duration',
			won				: 'Has won',
			},
		game_skelett		: {
			gameID 			: 0,
			gameDate		: $phpdate('today').format('Y-m-d'),
			duration		: '',
			team_one_won	: false,
			team_two_won 	: false,
			sourceID		: 0,
			status			: 'Active',
			game_ban		: [
				{'game_banID' : 0, 'championID' : '', 'teamID' : 1, 'champion' : ''},
				{'game_banID' : 0, 'championID' : '', 'teamID' : 1, 'champion' : ''},
				{'game_banID' : 0, 'championID' : '', 'teamID' : 1, 'champion' : ''},
				{'game_banID' : 0, 'championID' : '', 'teamID' : 1, 'champion' : ''},
				{'game_banID' : 0, 'championID' : '', 'teamID' : 1, 'champion' : ''},
				{'game_banID' : 0, 'championID' : '', 'teamID' : 2, 'champion' : ''},
				{'game_banID' : 0, 'championID' : '', 'teamID' : 2, 'champion' : ''},
				{'game_banID' : 0, 'championID' : '', 'teamID' : 2, 'champion' : ''},
				{'game_banID' : 0, 'championID' : '', 'teamID' : 2, 'champion' : ''},
				{'game_banID' : 0, 'championID' : '', 'teamID' : 2, 'champion' : ''},
				],
			game_player		: [
				{'game_playerID' : 0, 'playerID' : '', 'teamID' : 1, 'championID' : '', 'champion' : '', 'summoner_one' : '', 'summoner_two' : '', 'level' : '', 'kills' : '', 'deaths' : '', 'assists' : '', 'creep_score' : '', 'gold' : '', 'position' : '', 'won' : null},
				{'game_playerID' : 0, 'playerID' : '', 'teamID' : 1, 'championID' : '', 'champion' : '', 'summoner_one' : '', 'summoner_two' : '', 'level' : '', 'kills' : '', 'deaths' : '', 'assists' : '', 'creep_score' : '', 'gold' : '', 'position' : '', 'won' : null},
				{'game_playerID' : 0, 'playerID' : '', 'teamID' : 1, 'championID' : '', 'champion' : '', 'summoner_one' : '', 'summoner_two' : '', 'level' : '', 'kills' : '', 'deaths' : '', 'assists' : '', 'creep_score' : '', 'gold' : '', 'position' : '', 'won' : null},
				{'game_playerID' : 0, 'playerID' : '', 'teamID' : 1, 'championID' : '', 'champion' : '', 'summoner_one' : '', 'summoner_two' : '', 'level' : '', 'kills' : '', 'deaths' : '', 'assists' : '', 'creep_score' : '', 'gold' : '', 'position' : '', 'won' : null},
				{'game_playerID' : 0, 'playerID' : '', 'teamID' : 1, 'championID' : '', 'champion' : '', 'summoner_one' : '', 'summoner_two' : '', 'level' : '', 'kills' : '', 'deaths' : '', 'assists' : '', 'creep_score' : '', 'gold' : '', 'position' : '', 'won' : null},
				{'game_playerID' : 0, 'playerID' : '', 'teamID' : 2, 'championID' : '', 'champion' : '', 'summoner_one' : '', 'summoner_two' : '', 'level' : '', 'kills' : '', 'deaths' : '', 'assists' : '', 'creep_score' : '', 'gold' : '', 'position' : '', 'won' : null},
				{'game_playerID' : 0, 'playerID' : '', 'teamID' : 2, 'championID' : '', 'champion' : '', 'summoner_one' : '', 'summoner_two' : '', 'level' : '', 'kills' : '', 'deaths' : '', 'assists' : '', 'creep_score' : '', 'gold' : '', 'position' : '', 'won' : null},
				{'game_playerID' : 0, 'playerID' : '', 'teamID' : 2, 'championID' : '', 'champion' : '', 'summoner_one' : '', 'summoner_two' : '', 'level' : '', 'kills' : '', 'deaths' : '', 'assists' : '', 'creep_score' : '', 'gold' : '', 'position' : '', 'won' : null},
				{'game_playerID' : 0, 'playerID' : '', 'teamID' : 2, 'championID' : '', 'champion' : '', 'summoner_one' : '', 'summoner_two' : '', 'level' : '', 'kills' : '', 'deaths' : '', 'assists' : '', 'creep_score' : '', 'gold' : '', 'position' : '', 'won' : null},
				{'game_playerID' : 0, 'playerID' : '', 'teamID' : 2, 'championID' : '', 'champion' : '', 'summoner_one' : '', 'summoner_two' : '', 'level' : '', 'kills' : '', 'deaths' : '', 'assists' : '', 'creep_score' : '', 'gold' : '', 'position' : '', 'won' : null},
				],
			},
		show 				: {
			update_game		: {
				modal		: false,
				success 	: false,
				error		: false,
				error_msg 	: '',
				},
			delete_game  	: {
				modal			: false,
				success			: false,
				error 			: false,
				error_msg		: '',
				},
			new_game		: {
				param_verified	: false,
				error_msg		: '',
				created_success	: false,
				},
			rofl_file 			: {
				error			: null,
				},
			source_full			: false,
			image_uploaded		: false,
			},
		uploaded_url_complete 	: null, // 'https://custom-stats.de/public/img/customgame/source/fTnydj1VIdUBVRHX97oD_2025_03_15.png'
		stats 	: {
			game_active_count 	: 0,
			game_canceled_count	: 0,
			},
		async 	: {
			is_ready 	: false,
			game_ban 	: null,
			game_player : null,
			},

		edit : function(entry){
			var self = this;

			// take game
			self.entry = entry;

			// unset for select
			if(entry.sourceID === 0) entry.sourceID = null;

			// copy entry for editing
			self.entry_edit = angular.copy(entry);

			// load source
			self.get_source(entry.sourceID);

			// load game player and game ban
			self.load_game_player_and_game_ban(entry.gameID);
			},

		show_new_game : function(){
			var self = this;

			// reset entry
			self.entry = null;

			// game_player and game_ban here not necessary to load async, so mark as ready instantly
			self.async.is_ready = true;

			// extend entry with skelett fields
			self.entry_edit = _.pick(self.game_skelett, 'gameID', 'gameDate', 'status', 'team_one_won', 'team_two_won', 'sourceID');

			// copy game_player skelett
			self.game_player_edit = angular.copy(self.game_skelett.game_player);

			// for each game player entry
			_.each(self.game_player_edit, function(e){

				// all players are selectable
				e.player_pick_list = angular.copy(self.player_list);

				// all champions are selectable
				e.champion_pick_list = angular.copy(self.champion_list);
				});

			// copy game ban structure
			self.game_ban_edit = angular.copy(self.game_skelett.game_ban);

			// for each game ban entry
			_.each(self.game_ban_edit, function(e){

				// all champions are selectable
				e.champion_pick_list = angular.copy(self.champion_list);
				});

			// reset source
			self.source_edit = null;
			},

		reset_bans : function(teamID){
			var self = this;

			// for each ban entry
			self.game_ban_edit = _.each(self.game_ban_edit, function(e, idx, list){

				// skip non matching teamID
				if(e.teamID != teamID) return;

				// reset entry
				list[idx] = {
					championID 			: '',
					teamID 				: teamID,
					champion 			: '',
					champion_pick_list 	: angular.copy(self.champion_list),
					};
				});
			},

		reload_complete : function(reset_edit = false){
			var self = this;

			// reload all lists
			self.get_game_list(true);
			self.get_source_list(true);
			self.get_player_list(true);
			self.get_champion_list(true);
			},

		change_winner : function(list, teamID, won){
			var self = this;

			// switch winner/loser
			self.entry_edit.team_one_won = (teamID === 1) ? won : !won;
			self.entry_edit.team_two_won = (teamID === 2) ? won : !won;

			// for each game player
			_.each(list, function(e){

				// if teamID matches and won differs, update value
				if(e.teamID == teamID && e.won !== won) e.won = won;
				if(e.teamID != teamID && e.won === won) e.won = !won;

				// convert to bool (cause of default null)
				e.won = Boolean(e.won);
				});
			},

		change_source : function(sourceID){
			var self = this;

			// search for source entry in list
			self.source_edit = _.findWhere(self.source_list, {'sourceID': sourceID});
			},

		select_source : function(source){
			var self = this;

			// show modal
			self.show.source_full = true;
			},

		select_file : function(){
			var self = this;

			// check if there is a file selected
			self.file_selected = self.files.length > 0;
			},

		reset_file : function(){
			var self = this;

			// unset selected file input
			document.getElementById('file').value = '';
			self.file_selected = false;
			},

		update_game : function(entry){
			var self = this, param;

			// load original entry
			const original = _.findWhere(self.custom_game_list, {'gameID': entry.gameID});

			// if not found, abort
			if(_.isUndefined(original)) return;

			// default - no update needed
			var update_entry = false;

			// for each changable param
			_.each(['gameDate', 'duration', 'createTime', 'sourceID', 'canceled', 'status'], function(key){

				// if nothing changed, skip
				if(entry[key] == original[key]) return;

				// updated needed
				update_entry = true;
				});

			// if no update needed (cause of no changes), skip
			if(!update_entry) return;

			// helper fn
			const reset = function(wait_sec){

				// if timeout wanted
				if(wait_sec){

					// wait for that time, then reset
					$timeout(function(){ reset(); }, wait_sec * 1000);

					// stop here
					return;
					}

				// reset
				self.show.update_game.error = false;
				self.show.update_game.success = false;
				self.show.update_game.error_msg = '';
				};

			// set param
			param = {
				'gameID'	: entry.gameID,
				'canceled'	: (entry.status == 'Canceled') ? true : false,
				'gameDate'	: entry.gameDate,
				'duration'	: entry.duration,
				'sourceID'	: entry.sourceID === null ? 0 : entry.sourceID,
				'createTime': entry.createTime,
				};

			// check if request is basically okay
			if(!param.gameID || !param.createTime || !param.gameDate || !param.duration){

				// set error
				self.show.update_game.error = true;
				reset(3);
				}

			// init status
			self.status = 100;

			// load
			$leagueapi.send_request('customstats_api_update_custom_game', param, {
				204 : function(){

					// reload game list
					self.get_game_list();

					// update entry without reloading
					self.entry = angular.copy(self.entry_edit);

					// show success badge and reset after 5 sec
					self.show.update_game.success = true;

					// reset entry
					$timeout(function(){

						// hide modal and reset
						self.show.update_game.modal = false;
						reset();
						}, 1250);
					},
				400 : function(){

					// show error badge and message and reset after 5 sec
					self.show.update_game.error = true;
					self.show.update_game.error_msg = '[Game] Param error!';
					reset(5);
					},
				500 : function(){

					// show error badge and message and reset after 5 sec
					self.show.update_game.error = true;
					self.show.update_game.error_msg = '[Game] Server error. See logs!';
					reset(5);
					},
				'*' : function(data, status){

					// on any other error
					if(status != 204){

						// show error badge and message and reset after 5 sec
						self.show.update_game.error = true;
						self.show.update_game.error_msg = '[Game] Lib Status ' + status;
						reset(5);
						}

					// update status
					self.status = status;
					}
				});
			},

		update_game_player : function(entry){
			var self = this, param;

			// define param
			var param = {
				game_playerID	: entry.game_playerID,
				playerID 		: entry.playerID,
				teamID 			: entry.teamID,
				championID 		: entry.championID,
				champion 		: entry.champion,
				summoner_one 	: entry.summoner_one.toLowerCase(),
				summoner_two 	: entry.summoner_two.toLowerCase(),
				level 			: entry.level,
				kills 			: entry.kills,
				deaths 			: entry.deaths,
				assists 		: entry.assists,
				creep_score 	: entry.creep_score,
				gold 			: entry.gold,
				position 		: entry.position.toLowerCase(),
				won 			: entry.won
				};

			// check if request is basically okay
			if(!param.game_playerID){

				// set error and abort
				self.status = 400;
				return;
				}

			// init status
			self.status = 100;

			// update
			$leagueapi.send_request('customstats_api_update_game_player', param, {
				204 : function(){

				// search original entry
				const original = _.find(self.game_player, function(game_player){
					return game_player.game_playerID === param.game_playerID;
					});

				// replace values (avoid reloading)
				if(original) _.extend(original, entry);

				// show success badge
				self.show.update_game.success = true;

				// reset entry
				$timeout(function(){

					// hide modal and reset
					self.show.update_game.success = false;
					self.show.update_game.modal = false;
					}, 2500);
					},
				400 : function(){

					// show error badge and message and reset after 5 sec
					self.show.update_game.error = true;
					self.show.update_game.error_msg = '[Game Player] Param error!';
					reset(5);
					},
				500 : function(){

					// show error badge and message and reset after 5 sec
					self.show.update_game.error = true;
					self.show.update_game.error_msg = '[Game Player] Server error. See logs!';
					reset(5);
					},
				'*' : function(data, status){

					// on any other error
					if(status != 204){

						// show error badge and message and reset after 5 sec
						self.show.update_game.error = true;
						self.show.update_game.error_msg = '[Game Player] Lib Status ' + status;
						reset(5);
						}

					// update status
					self.status = status;
					}
				});
			},

		update_game_player_list : function(list){
			var self = this, param;

			// if not list or empty, abort
			if(!_.isArray(list) || _.isEmpty(list)) return;

			// define param checklist
			const checklist = ['playerID','teamID','championID','champion','summoner_one','summoner_two','level','kills','deaths','assists','creep_score','gold','position','won'];

			// for each game player entry
			_.each(list, function(e){

				/**
				** update existing game_player entry
				**/
				if(e.game_playerID){

					// load original entry
					const original = _.findWhere(self.game_player, {'game_playerID': e.game_playerID});

					// if not found, skip
					if(_.isUndefined(original)) return;

					// default - don't update entry
					var update_entry = false;

					// check for changes
					_.each(checklist, function(check_key){

						// if nothing changed (soft check), skip
						if(e[check_key] == original[check_key]) return;

						// otherwise, update needed
						update_entry = true;
						});

					// if nothing changed, skip
					if(!update_entry) return;

					// update entry
					self.update_game_player(e);
					}

				/**
				** create non-existing game_player entry
				**/
				else if(!e.game_playerID){

					// add gameID manually
					e.gameID = self.entry_edit.gameID;

					// define won
					if(e.teamID == 1) e.won = Boolean(self.entry_edit.team_one_won);
					if(e.teamID == 2) e.won = Boolean(self.entry_edit.team_two_won);

					console.log(self.entry_edit);

					// search for champion name by ID
					if(e.championID) e.champion = _.findWhere(self.champion_list, {championID: e.championID}).name;

					// create entry
					self.create_game_player(e);
					}
				});
			},

		update_game_ban : function(entry){
			var self = this, param;

			// define param
			var param = {
				game_banID		: entry.game_banID,
				gameID 			: entry.playerID,
				teamID 			: entry.teamID,
				championID 		: entry.championID,
				champion 		: entry.champion,
				};

			// check if request is basically okay
			if(!param.game_banID){

				// set error and abort
				self.status = 400;
				return;
				}

			// helper fn
			const reset = function(wait_sec){

				// if timeout wanted
				if(wait_sec){

					// wait for that time, then reset
					$timeout(function(){ reset(); }, wait_sec * 1000);

					// stop here
					return;
					}

				// reset
				self.show.update_game.error = false;
				self.show.update_game.success = false;
				self.show.update_game.error_msg = '';
				};

			// init status
			self.status = 100;

			// update
			$leagueapi.send_request('customstats_api_update_game_ban', param, {
				204 : function(){

				// search original entry
				const original = _.find(self.game_ban, function(game_ban){
					return game_ban.game_banID === param.game_banID;
					});

				// replace values (avoid reloading)
				if(original) _.extend(original, entry);

				// show success badge
				self.show.update_game.success = true;

				// reset entry
				$timeout(function(){

					// hide modal and reset
					self.show.update_game.success = false;
					self.show.update_game.modal = false;
					}, 2500);
					},
				400 : function(){

					// show error badge and message and reset after 5 sec
					self.show.update_game.error = true;
					self.show.update_game.error_msg = '[Game Ban] Param error!';
					reset(5);
					},
				500 : function(){

					// show error badge and message and reset after 5 sec
					self.show.update_game.error = true;
					self.show.update_game.error_msg = '[Game Ban] Server error. See logs!';
					reset(5);
					},
				'*' : function(data, status){

					// on any other error
					if(status != 204){

						// show error badge and message and reset after 5 sec
						self.show.update_game.error = true;
						self.show.update_game.error_msg = '[Game Ban] Lib Status ' + status;
						reset(5);
						}

					// update status
					self.status = status;
					}
				});
			},

		update_game_ban_list : function(list){
			var self = this, param;

			// if not list or empty, abort
			if(!_.isArray(list) || _.isEmpty(list)) return;

			// define param checklist
			const checklist = ['teamID','championID','champion'];

			// for each game player entry
			_.each(list, function(e){

				/**
				** update existing game_ban entry
				**/
				if(e.game_banID){

					// load original entry
					const original = _.findWhere(self.game_ban, {'game_banID': e.game_banID});

					// if not found, skip
					if(_.isUndefined(original)) return;

					// default - don't update entry
					var update_entry = false;

					// check for changes
					_.each(checklist, function(check_key){

						// if nothing changed (soft check), skip
						if(e[check_key] == original[check_key]) return;

						// otherwise, update needed
						update_entry = true;
						});

					// if nothing changed, skip
					if(!update_entry) return;

					// update entry
					self.update_game_ban(e);
					}

				/**
				** create non-existing game_ban entry
				**/
				else if(!e.game_banID){

					// add gameID manually
					e.gameID = self.entry_edit.gameID;

					// search for champion name by ID
					if(e.championID) e.champion = _.findWhere(self.champion_list, {championID: e.championID}).name;

					// create entry
					self.create_game_ban(e);
					}
				});
			},

		create_game_player : function(entry){
			var self = this;

			// define param
			var param = {
				gameID 			: entry.gameID,
				playerID 		: entry.playerID,
				teamID 			: entry.teamID,
				championID 		: entry.championID,
				champion 		: entry.champion,
				summoner_one 	: entry.summoner_one.toLowerCase(),
				summoner_two 	: entry.summoner_two.toLowerCase(),
				level 			: entry.level,
				kills 			: entry.kills,
				deaths 			: entry.deaths,
				assists 		: entry.assists,
				creep_score 	: entry.creep_score,
				gold 			: entry.gold,
				position 		: entry.position.toLowerCase(),
				won 			: entry.won
				};

			// check if request is basically okay
			if(!param.gameID || !param.playerID || !param.teamID || !param.championID || !param.champion || !param.summoner_one || !param.summoner_two || !param.level || param.kills === '' || param.deaths === '' || param.assists === '' || param.creep_score === '' || !param.gold || !param.position || param.won === null){

				// set error and abort
				self.status = 400;
				return;
				}

			// init status
			self.status = 100;

			// update
			$leagueapi.send_request('customstats_api_create_game_player', param, {
				201 : function(data){

					// reload game player list by gameID
					self.load_game_player_and_game_ban(param.gameID);
					},

				'*' : function(data, status){

					// update status
					self.status = status;
					}
				});
			},

		create_game_ban : function(entry){
			var self = this;

			// define param
			var param = {
				gameID 			: entry.gameID,
				teamID 			: entry.teamID,
				championID 		: entry.championID,
				champion 		: entry.champion,
				};

			// check if request is basically okay
			if(!param.gameID || !param.teamID || !param.championID || !param.champion){

				// set error and abort
				self.status = 400;
				return;
				}

			// init status
			self.status = 100;

			// update
			$leagueapi.send_request('customstats_api_create_game_ban', param, {
				201 : function(data){

					// reload game ban list by gameID
					self.load_game_player_and_game_ban(param.gameID);
					},

				'*' : function(data, status){

					// update status
					self.status = status;
					}
				});
			},

		delete_game : function(entry){
			var self = this;

			// define param
			var param = {
				gameID	: entry.gameID,
				};

			// check if request is basically okay
			if(!param.gameID){

				// set error and abort
				self.status = 400;
				return;
				}

			// helper fn
			const reset = function(wait_sec){

				// if timeout wanted
				if(wait_sec){

					// wait for that time, then reset
					$timeout(function(){ reset(); }, wait_sec * 1000);

					// stop here
					return;
					}

				// reset
				self.show.delete_game.error = false;
				self.show.delete_game.success = false;
				self.show.delete_game.error_msg = '';
				};

			// init status
			self.status = 100;

			// update
			$leagueapi.send_request('customstats_api_delete_custom_game', param, {
				204 : function(){

				// reload list
				self.get_game_list();

				// show success badge
				self.show.delete_game.success = true;

				// reset entry
				$timeout(function(){

					// hide modal and reset
					self.show.delete_game.success = false;
					self.show.delete_game.modal = false;
					}, 2500);
					},
				400 : function(){

					// show error badge and message and reset after 5 sec
					self.show.delete_game.error = true;
					self.show.delete_game.error_msg = 'Param error!';
					reset(5);
					},
				500 : function(){

					// show error badge and message and reset after 5 sec
					self.show.delete_game.error = true;
					self.show.delete_game.error_msg = 'Server error. See logs!';
					reset(5);
					},
				'*' : function(data, status){

					// on any other error
					if(status != 204){

						// show error badge and message and reset after 5 sec
						self.show.delete_game.error = true;
						self.show.delete_game.error_msg = 'Lib Status ' + status;
						reset(5);
						}

					// update status
					self.status = status;
					}
				});
			},

		prepare_image_upload : function(entry_edit){
			var self = this, file_list, file,
				param, file_reader, src_data;

			// take dropped file array
			file_list = document.getElementById('file').files;

			// if no file, return here
			if(!_.size(file_list)) return;

			// take the file
			file = _.first(file_list);

			// define param
			param = {
				'gameDate'			: entry_edit.gameDate,
				'base64_image' 		: '',
				'mime_type'			: file.type,
				'size'				: file.size,
				};

			// instance file reader
			file_reader = new FileReader();

			// file reader
			file_reader.onload = function(file_loaded_event){

				// base64 image data
				src_data = file_loaded_event.target.result;

				// add to param
				param.base64_image = src_data;

				// upload image
				self.upload_image(param);
				}

			// read file
			file_reader.readAsDataURL(file);
			},

		read_rofl : function(files){
			var self = this, file;

			// if no file, return here
			if(!_.size(files)) return;

			// take the file
			file = _.first(files);

			// read metadata from rofl file
			$app.read_rofl_metadata(file, function(error, meta){

				// FileReader runs outside of angular, so start a digest
				$scope.$evalAsync(function(){

					// on error
					if(error){

						// set error message and abort
						self.show.rofl_file.error = error;
						return;
						}

					// print in console
					console.info('ROFL Metadata RAW: ', meta);

					// build result
					self.rofl_metadata = {
						'duration'		: meta.gameLength ? Math.floor(Math.round(meta.gameLength / 1000) / 60) + '.' + ('0' + Math.round(meta.gameLength / 1000) % 60).slice(-2) : null,
						'winner_teamID'	: null,
						'players'		: [],
						};

					// each player in metadata
					_.each(meta.statsJson, function(player){

						// build player result obj
						var player_res = {
							'riot_PUUID'    : player.PUUID,
							'ingame_name'   : player.RIOT_ID_GAME_NAME,
							'champion_name' : $leagueapi.translate_riot_champion(player.SKIN) ?? player.SKIN,
							'summoner_one'	: $leagueapi.translate_riot_summoner(player.SUMMONER_SPELL_1),
							'summoner_two'	: $leagueapi.translate_riot_summoner(player.SUMMONER_SPELL_2),
							'position'      : $leagueapi.translate_riot_position(player.INDIVIDUAL_POSITION),
							'has_won'       : (player.WIN == 'Win') ? true : (player.WIN == 'Fail') ? false : null,
							'kills'         : player.CHAMPIONS_KILLED,
							'deaths'        : player.NUM_DEATHS,
							'assists'       : player.ASSISTS,
							'gold'          : player.GOLD_EARNED,
							'level'         : parseInt(player.LEVEL),
							'creep_score'   : player.MINIONS_KILLED,
							'teamID'		: player.TEAM == 100 ? 1 : (player.TEAM == 200) ? 2 : null,
							};

						// get winner team ID once
						if(self.rofl_metadata.winner_teamID === null){

							// update
							self.rofl_metadata.winner_teamID = (player_res.teamID == 1) == !!player_res.has_won ? 1 : 2;
							}

						// add to list
						self.rofl_metadata.players.push(player_res);
						});

					// sort list by teamID
					self.rofl_metadata.players = _.sortBy(self.rofl_metadata.players, 'teamID');

					// print in console
					console.info('ROFL Metadata Converted: ', self.rofl_metadata);
					});
				});
			},

		import_rofl_metadata : function(metadata){
			var self = this;

			// for each player in metadata
			_.each(metadata.players, function(player, idx){

				// players 1-5
				if(_.contains([0,1,2,3,4], idx) && player.teamID != 1) return;

				// player 6-10
				if(_.contains([5,6,7,8,9], idx) && player.teamID != 2) return;

				// update values
				self.game_player_edit[idx].kills = player.kills;
				self.game_player_edit[idx].deaths = player.deaths;
				self.game_player_edit[idx].assists = player.assists;
				self.game_player_edit[idx].creep_score = player.creep_score;
				self.game_player_edit[idx].gold = player.gold;
				self.game_player_edit[idx].level = player.level;
				self.game_player_edit[idx].won = player.has_won;

				// search for player by riot_PUUID
				var related_player = _.findWhere(self.player_list, {'riot_PUUID' : player.riot_PUUID});

				// if found, update playerID
				if(related_player) self.game_player_edit[idx].playerID = related_player.playerID;

				// search for champion by name
				var related_champion = _.findWhere(self.champion_list, {'name' : player.champion_name});

				// if found
				if(related_champion){

					// update champion ID
					self.game_player_edit[idx].championID = related_champion.championID;

					// update champion name
					self.game_player_edit[idx].champion = related_champion.name;
					}

				// translate summoners
				self.game_player_edit[idx].summoner_one = player.summoner_one;
				self.game_player_edit[idx].summoner_two = player.summoner_two;

				self.game_player_edit[idx].position = player.position;
				});

			// get winner team ID
			self.entry_edit.team_one_won = metadata.winner_teamID == 1;
			self.entry_edit.team_two_won = metadata.winner_teamID == 2;

			// define duration
			self.entry_edit.duration = metadata.duration;

			console.log('New game: ', self.game_player_edit);

			console.log(self.entry_edit);

			},

		show_update_game : function(entry_edit){
			var self = this, update_changelog, changes;

			// render modal
			self.show.update_game.modal = true;

			// default changelog
			update_changelog = {
				gamedata  	: [],
				playerdata	: [],
				bandata 	: [],
				has_changes : false,
				};

			// reset changelog
			self.update_changelog = update_changelog;

			function build_changes(original, edited, ID_key, ignore_keys = []){

				var map = _.indexBy(original, ID_key);

				return _.chain(edited).map(function(item){

					var changes = diff(map[item[ID_key]], item, ignore_keys);

					if(!map[item[ID_key]] || _.isEmpty(changes)){

						return null;
						}

					update_changelog.has_changes = true;

					var result = {
						changes	: changes,
						};

					result[ID_key] = item[ID_key];

					return result;

					}).compact().value();
				};

			function diff(old_obj, new_obj, ignore_keys, path, result){
				path = path || '';
				result = result || [];
				ignore_keys = ignore_keys || [];

				var keys = _.union(_.keys(old_obj || {}), _.keys(new_obj || {}));

				_.each(keys, function(key){

					// if there are keys to ignore and key matches, skip
					if(ignore_keys && _.contains(ignore_keys, key)) return;

					// skip Angular internal keys
					if(key.indexOf("$$") === 0) return;

					var full_path = path ? path + "." + key : key;

					var old_val = old_obj ? old_obj[key] : undefined;
					var new_val = new_obj ? new_obj[key] : undefined;

					// nested object
					if(_.isObject(old_val) && _.isObject(new_val) && !_.isArray(old_val) && !_.isArray(new_val)){
						diff(old_val, new_val, [], full_path, result);
						}

					else if(!_.isEqual(old_val, new_val)){

						result.push({
							path: full_path,
							old	: old_val,
							new	: new_val
							});
						}
					});

				return result;
				}

			// changes of playerdata
			update_changelog.playerdata = build_changes(self.game_player, self.game_player_edit, 'game_playerID', ['player_pick_list', 'champion_pick_list']);

			// changes of bans
			update_changelog.bandata = build_changes(self.game_ban, self.game_ban_edit, 'game_banID', ['game_banID', 'champion_pick_list']);

			// get all changes made
			changes = diff(self.entry, entry_edit, ['team_one_won', 'team_two_won']);

			// if we have any changes
			if(!_.isEmpty(changes)){

				// set flag for changelog and add gameID
				update_changelog.has_changes = true;
				update_changelog.gamedata = [{
					'gameID'	: entry_edit.gameID,
					'changes'	: changes,
					}];
				}

			// take changelog
			self.update_changelog = update_changelog;
			},

		show_delete_game : function(entry_edit){
			var self = this;

			// default - don't delete source
			self.entry_edit.delete_source = false;

			// show modal
			self.show.delete_game.modal = true;
			},

		get_game_player : function(gameID){
			var self = this, param;

			// reset winner team
			self.entry_edit.team_one_won = null;
			self.entry_edit.team_two_won = null;

			// set param
			param = {
				'gameID'	: gameID,
				};

			// set status
			self.status = 100;

			// load
			$leagueapi.send_request('customstats_api_get_game_player', param, {
				200 : function(data){

					// for each game player
					_.each(data, function(e){

						// convert summoners to lowercase
						e.summoner_one = e.summoner_one.toLowerCase();
						e.summoner_two = e.summoner_two.toLowerCase();
						e.position = e.position.toUpperCase();

						// search for matching player and extend data
						e.player = _.findWhere(self.player_list, {'playerID': e.playerID});

						// set winner team once
						if(self.entry_edit.team_one_won === null && e.teamID == 1) self.entry_edit.team_one_won = e.won;
						if(self.entry_edit.team_two_won === null && e.teamID == 2) self.entry_edit.team_two_won = e.won;
						});

					// sort by team ID (team one first, team two second)
					data = _.sortBy(data, 'teamID');

					// take data
					self.game_player = data;

					// prefill game player by skelett
					self.game_player_edit = angular.copy(self.game_skelett.game_player);

					// define idx lists for both teams
					const t1_idx_list = [0,1,2,3,4];
					const t2_idx_list = [5,6,7,8,9];

					// for each found data
					_.each(data, function(e){

						// for team one
						if(e.teamID == 1) var idx = t1_idx_list.shift();
						if(e.teamID == 2) var idx = t2_idx_list.shift();

						// overwrite with real data (if we have one)
						self.game_player_edit[idx] = angular.copy(e);
						});

					// if promise defined, mark req finished
					if(self.async.game_player) self.async.game_player.resolve();
					},
				'*' : function(data, status){

					// update status
					self.status = status;
					}
				});
			},

		get_game_ban(gameID){
			var self = this, param;

			// set param
			param = {
				'gameID'	: gameID,
				};

			// load
			$leagueapi.send_request('customstats_api_get_game_ban', param, {
				200 : function(data){

					// sort by team ID (team one first, team two second)
					data = _.sortBy(data, 'teamID');

					// take data
					self.game_ban = data;

					// prefill game ban by skelett
					self.game_ban_edit = angular.copy(self.game_skelett.game_ban);

					// define idx lists for both teams
					const t1_idx_list = [0,1,2,3,4];
					const t2_idx_list = [5,6,7,8,9];

					// for each found data
					_.each(data, function(e){

						// for team one
						if(e.teamID == 1) var idx = t1_idx_list.shift();
						if(e.teamID == 2) var idx = t2_idx_list.shift();

						// overwrite with real data (if we have one)
						self.game_ban_edit[idx] = angular.copy(e);
						});

					// // for each found data
					// _.each(data, function(e, idx){

					// 	// overwrite with real data (if we have one)
					// 	self.game_ban_edit[idx] = angular.copy(e);
					// 	});

					// if promise defined, mark req finished
					if(self.async.game_ban) self.async.game_ban.resolve();
					},
				'*' : function(data, status){

					// no status to avoid loading abortion
					}
				});
			},

		get_source(sourceID = null){
			var self = this, param;

			// reset entry
			self.source = null;
			self.source_edit = null;

			// set param
			param = {
				'sourceID'	: sourceID,
				};

			// check if request is basically okay
			if(param.sourceID === 0){

				// abort
				return;
				}

			// load
			$leagueapi.send_request('customstats_load_source_url', param, {
				200 : function(data){

					self.source = data;
					self.source_edit = angular.copy(data);
					},
				'*' : function(data, status){

					// no status to avoid loading abortion
					}
				});
			},

		get_source_list : function(){
			var self = this, param;

			// set param
			param = {};

			// init status
			self.status = 100;

			// load
			$leagueapi.send_request('customstats_load_source_url', param, {
				200 : function(data){

					// take list of all sources
					self.source_list = data;
					},
				'*' : function(data, status){

					// update status
					self.status = status;
					}
				});
			},

		get_config : function(project){
			var self = this, param;

			// set param
			param = {
				'project'	: project,
				};

			// load
			$app.send_base_request('customstats_base_get_config', param, {
				200 : function(data){

					// take data
					self.config = data;
					},
				'*' : function(data, status){

					// no status to avoid loading abortion
					}
				});
			},

		get_game_list : function(){
			var self = this, param;

			// set param
			param = {};

			// init status
			self.status = 100;

			// load
			$leagueapi.send_request('customstats_get_custom_game', param, {
				200 : function(data){

					// reset
					self.stats.game_active_count = 0;
					self.stats.game_canceled_count = 0;

					// newest first
					data = data.reverse();

					// for each game
					_.each(data, function(e){

						// translate status
						e.status = self.status_list[e.canceled];

						// count for global stats
						if(e.status == 'Active') self.stats.game_active_count++;
						else if(e.status == 'Canceled') self.stats.game_canceled_count++;
						});

					// take data
					self.custom_game_list = data;
					},
				'*' : function(data, status){

					// take status
					self.status = status;
					}
				});
			},

		get_champion_list : function(reload = false){
			var self = this, param;

			// set param
			param = {};

			// init status
			self.status = 100;

			// load
			$leagueapi.send_request('customstats_load_champion', param, {
				200 : function(data){

					// sort by name ascending
					data = _.sortBy(data, 'name');

					// take data
					self.champion_list = data;

					// copy for bans / played select lists
					self.champion_ban_list = angular.copy(data);
					self.champion_pick_list = angular.copy(data);

					// create an indexed list enabling search by ID
					self.champion_list_idx = _.indexBy(data, 'championID');

					// update selectable champions
					if(reload) self._update_selectable_champion();
					},
				'*' : function(data, status){

					// take status
					self.status = status;
					}
				});
			},

		get_player_list : function(reload = false){
			var self = this, param;

			// set param
			param = {
				'with_analyze'	: false,
				};

			// init status
			self.status = 100;

			// load
			$leagueapi.send_request('customstats_load_player', param, {
				200 : function(data){

					// for each player
					_.each(data, function(e){

						// add lowercase name without whitespace
						e.lc_ingame_name = e.ingame_name.toLowerCase().trim().replace(/\s+/g, '');
						});

					// take data
					self.player_list = data;

					// create an indexed list enabling search by ID
					self.player_list_idx = _.indexBy(data, 'playerID');

					// update selectable players
					if(reload) self._update_selectable_player();
					},
				'*' : function(data, status){

					// take status
					self.status = status;
					}
				});
			},

		create_custom_game : function(entry){
			var self = this, param;

			// if no entry, abort
			if(!entry) return;

			// helper fn
			const reset = function(wait_sec){

				// if timeout wanted
				if(wait_sec){

					// wait for that time, then reset
					$timeout(function(){ reset(); }, wait_sec * 1000);

					// stop here
					return;
					}

				// reset
				self.show.new_game.error_msg = '';
				};

			// define param
			param = {
				'gameDate'	: entry.gameDate,
				'duration'	: entry.duration,
				'sourceID'	: entry.sourceID,
				'canceled'	: entry.status == 'Canceled',
				'data'		: {
					'game_player'	: entry.game_player,
					'game_ban'		: entry.game_ban_list,
					},
				};

			// init status
			self.status = 100;

			// create
			$leagueapi.send_request('customstats_api_create_custom_game', param, {
				201 : function(data){

					// reload game list
					self.get_game_list();

					// set success
					self.set_success_message('created_success', 5);

					// after 4 seconds
					$timeout(function(){

						// reset
						// self.game_metadata = null;
						}, 4000);
					},
				400 : function(){

					// show error badge and message and reset after 5 sec
					self.show.new_game.error_msg = 'Param error. See logs!';
					reset(5);
					},
				500 : function(){

					// show error badge and message and reset after 5 sec
					self.show.new_game.error_msg = 'Server error. See logs!';
					reset(5);
					},
				'*' : function(data, status){

					// on any other error
					if(status != 201){

						// show error badge and message and reset after 5 sec
						self.show.new_game.error_msg += ' Lib Status: ' + status;
						reset(5);
						}

					// update status
					self.status = status;
					}
				});
			},

		verify_new_game_param : function(entry, game_player, game_ban){
			var self = this, error_delay = 5, success_delay = 5;

			// reset game metadata
			self.game_metadata = null;

			// add data to complete game
			entry.game_player = game_player;
			entry.game_ban = game_ban;
			entry.game_ban_list = []; // used to filter placeholders while backend does not allow empty fields in list

			// debug!
			console.info('Verify new game param entry: ', entry);

			// take checkbox value and set winner team (1 or 2) or null if no winner set
			entry.winner_teamID = (entry.team_one_won) ? 1 : (entry.team_two_won) ? 2 : null;

			// for each ban object (team 1)
			_.each(entry.game_ban, function(e, idx, list){

				// if not set, skip
				if(_.isUndefined(e) || !e.championID) return;

				// define teamID using idx
				e.teamID = (idx < 5) ? 1 : 2;

				// get champion name by ID
				e.champion = _.findWhere(self.champion_list, {'championID' : e.championID}).name;

				// add to internal ban list
				entry.game_ban_list.push(e);
				});

			// take param copy
			var param = angular.copy(entry);

			// 1) source
			if(!param.sourceID){

				// set error
				return self.set_error_message('Quelle bitte zuerst hochladen.', error_delay);
				}

			// 2) winner, gameDate, duration
			if(!param.winner_teamID || !param.gameDate || !param.duration){

				// set error
				return self.set_error_message('Fehler... Überprüfe Gewinner|Datum|Spiellänge.', error_delay);
				}

			// 3) game player params
			_.each(param.game_player, function(e){

				// set won true, if team won this game
				if(e.teamID == 1) e.won = param.team_one_won;
				if(e.teamID == 2) e.won = param.team_two_won;

				// get champion name
				if(e.championID) e.champion = _.findWhere(self.champion_list, {'championID' : e.championID}).name;

				// default deeper error
				var deeper_error = false;

				// for these special possible 0 values, set default (avoid 0 in html for better usage)
				_.each(['kills', 'deaths', 'assists', 'creep_score'], function(key){

					// if not set and already error triggered, error
					if(e[key] === '' && !deeper_error) return deeper_error = true;
					});

				// on error
				if(deeper_error){

					// show error
					return self.set_error_message('Fehler in Team ('+ e.teamID +')... Überprüfe Kills|Deaths|Assists|Creep Score', error_delay);
					}

				// on error
				if(!e.playerID || !e.teamID || !e.championID || !e.champion || !e.summoner_one || !e.summoner_two || !e.level || !e.gold || !e.position || typeof e.won !== 'boolean'){

					// show error
					return self.set_error_message('Fehler... Überprüfe Spieler|Champion|Summoners|Level|Position|Gold', error_delay);
					}

				// convert position to lowercase
				e.position = e.position.toLowerCase();
				});

			// 4) check game winner (need one, don't allow none or two)
			if((!param.team_one_won && !param.team_two_won) || param.team_one_won && param.team_two_won){

				// show error
				return self.set_error_message('Fehler... Überprüfe die Gewinner/Verlierer', error_delay);
				}

			// if error message exists, return
			if(self.show.new_game.error_msg) return;

			// set success
			self.set_success_message('param_verified', success_delay);

			// set new global game param
			self.game_metadata = param;

			// debug!
			console.info('Successfully verified game metadata used to create game: ', self.game_metadata);
			},

		set_error_message : function(message, delay){
			var self = this;

			// set message
			self.show.new_game.error_msg = message;

			// delay reset
			return $timeout(function(){ self.show.new_game.error_msg = '' }, delay * 1000);
			},

		set_success_message : function(success_type, delay){
			var self = this;

			// show success
			self.show.new_game[success_type] = true;

			// delay reset
			return $timeout(function(){ self.show.new_game[success_type] = false }, delay * 1000);
			},

		upload_image : function(entry){
			var self = this, param;

			// define param
			param = {
				'type'				: 'customgame_source',
				'base64_image'		: entry.base64_image,
				'mime_type'			: entry.mime_type,
				'size'				: entry.size,
				'param'				: {
					'gameDate'		: entry.gameDate,
					},
				};

			// check basically if request is okay
			if(!param.type || !param.param || !param.param.gameDate || !param.base64_image || !param.mime_type || !param.size){

				// set error status
				self.status = 400;
				return;
				}

			// define status
			self.status = 100;

			// upload
			$leagueapi.send_request('customstats_api_upload_customgame_source', param, {
				201 : function(data){

					// set image uploaded
					self.show.image_uploaded = true;

					// add sourceID to newgame
					self.entry_edit.sourceID = data.sourceID;
					self.uploaded_url_complete = $app.board_get_server_info().server_url + '/public/img/customgame/source/' + data.filename;
					},
				'*' : function(data, status){

					// take status
					self.status = status;
					}
				});
			},

		load_game_player_and_game_ban : function(gameID){
			var self = this;

			// reset ready state
			self.async.is_ready = false;

			// init promise
			var game_ban = $q.defer();
			var game_player = $q.defer();

			// global promise
			self.async.game_ban = game_ban;
			self.async.game_player = game_player;

			// execute requests
			self.get_game_ban(gameID);
			self.get_game_player(gameID);

			// wait for both requests to be finished
			$q.all([
				self.async.game_ban.promise,
				self.async.game_player.promise,
				])
			.then(function(){

				// update seletable player list
				self._update_selectable_player();

				// update selectable champion list
				self._update_selectable_champion();

				// select is ready
				self.async.is_ready = true;

				// reset
				self.async.game_ban = null;
				self.async.game_player = null;
				});
			},

		_update_selectable_champion : function(){
			var self = this;

			// build lists of selected champions (banned and played)
			const banned_championID_list = _.uniq(_.map(self.game_ban_edit, 'championID'));
			const played_championID_list = _.uniq(_.map(self.game_player_edit, 'championID'));

			// merge lists
			const championID_list = _.union(played_championID_list, banned_championID_list);

			// default
			const champion_lookup = {};

			// create lookup table (faster than _.contains())
			_.each(championID_list, function(championID){
				champion_lookup[championID] = true;
				});

			// SOMETHING LIKE THIS NEEDED FOR NON EXISTING ENTRIES - BUT GAME_PLAYER AND GAME_BAN entries need to be created then, not updated
			// for(var i = 0; i < 10; i++){

			// 	if(_.isUndefined(self.game_ban_edit[i])){
			// 		self.game_ban[i] = angular.copy(self.game_skelett.game_ban[i]);
			// 		self.game_ban_edit[i] = angular.copy(self.game_skelett.game_ban[i]);
			// 		}

			// 	if(_.isUndefined(self.game_player_edit[i])){
			// 		self.game_player[i] = self.game_skelett.game_player[i];
			// 		self.game_player_edit[i] = self.game_skelett.game_player[i];
			// 		}

			// 	self.game_ban_edit[i].champion_pick_list = _.filter(self.champion_list, function(c){

			// 		return c.championID === self.game_ban_edit[i].championID || !champion_lookup[c.championID];
			// 		});

			// 	self.game_player_edit[i].champion_pick_list = _.filter(self.champion_list, function(c){

			// 		return c.championID === self.game_player_edit[i].championID || !champion_lookup[c.championID];
			// 		});
			// 	}

			// for both lists
			_.each([self.game_ban_edit, self.game_player_edit], function(list){

				// and for each of it's entries
				_.each(list, function(e){

					// filter list (don't allow the selected champ or another selected champ elsewhere in all other lists)
					e.champion_pick_list = _.filter(self.champion_list, function(c){
						return c.championID === e.championID || !champion_lookup[c.championID];
						});
					});
				});
			},

		_update_selectable_player : function(){
			var self = this;

			// build lists of selected players
			const playerID_list = _.uniq(_.map(self.game_player_edit, 'playerID'));

			// default
			const player_lookup = {};

			// create lookup table
			_.each(playerID_list, function(playerID){
				player_lookup[playerID] = true;
				});

			// for all players
			_.each(self.game_player_edit, function(e){

				// filter list
				e.player_pick_list = _.filter(self.player_list, function(p){
					return p.playerID === e.playerID || !player_lookup[p.playerID];
					});
				});
			},
		};

	// define view
	$scope.ui_review = function(board_status){

		// init config loading
		$scope.view.get_config(board_status.project);

		// load champion list
		$scope.view.get_champion_list();

		// load player list
		$scope.view.get_player_list();

		// load games
		$scope.view.get_game_list();

		// load sources
		$scope.view.get_source_list();
		};

	// when app board is ready
	$app.board_status_ready(function(board_status){

		// init module
		$scope.ui_review(board_status);
		});

	}]);
