const Match = require('../app/api/mmc/models/Match')
const Team = require('../app/api/mmc/models/Team')

const allTeams = []
const statusError = { serverError: true }
const minutesBefore = 20
const minutesAfter = 60

const ServiceServer = {
    getAllTeams: async function () {
        try {
            const teams = await Team.find()
            return allTeams.push(...teams)
        } catch (error) {
            console.log(error)
            return statusError
        }

    },

    searchLiveMatch: async function () {
        try {
            let now = new Date()
            const before = new Date(Date.now() - (1000 * minutesBefore * 60));
            const after = new Date(Date.now() + (1000 * minutesAfter * 60));
            let matchs = await Match.find({ gameOver: false, datetime: { $gt: before, $lt: after} }).populate('Stadium')
            return matchs
        } catch (error) {
            console.log(error)
            return statusError
        }

    },

    getLiveMatch: async function () {
        try {
            let matchs = await this.searchLiveMatch()
            for (let i = 0; i < matchs.length; i++) {
                allTeams.map((team) => {
                    if (team._id.toString() == matchs[i].homeTeam.toString())
                        matchs[i].homeTeam = team
                    else if (team._id.toString() == matchs[i].visitingTeam.toString())
                        matchs[i].visitingTeam = team
                })
            }
            return matchs
        } catch (error) {
            console.log(error)
            return statusError
        }

    },

    getDatesLiveMatch: async function () {
        try {
            const matchs = await this.searchLiveMatch()
            const date = matchs.map((match) => match.datetime)
            return date
        } catch (error) {
            console.log(error)
            return statusError
        }

    },
    
    startMatch: async function (id) {
        try {
            const now = new Date()
            let matchs = await Match.findByIdAndUpdate(id, { startedIn: now })
            return matchs
        } catch (error) {
            console.log(error)
            return statusError
        }

    },

    verifyNewsMatch: async function () {
        let response = ''
        if (allTeams.length <= 0)
            response = await this.getAllTeams()
        if (response.hasOwnProperty('serverError'))
            return
        const [matchs, dates] = await Promise.all([this.getLiveMatch(), this.getDatesLiveMatch()])
        if (matchs.hasOwnProperty('serverError') || dates.hasOwnProperty('serverError'))
            return
        return [matchs, dates]
    },

    delay: function (dl = 3000) {
        return new Promise(resolve => setTimeout(resolve, dl));
    },

}

module.exports = ServiceServer;
// export default ServiceServer;